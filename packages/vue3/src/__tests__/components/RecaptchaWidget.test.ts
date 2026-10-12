import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import RecaptchaWidget from "../../components/RecaptchaWidget.vue";

// Deliberately not a `declare global` augmentation — host apps declare their
// own broader `Window.grecaptcha` global (see each app's `vite-env.d.ts`);
// a second global declaration here would conflict with it. A local type +
// cast is enough for this test file's own use of `window.grecaptcha`.
interface GrecaptchaApi {
  ready(callback: () => void): void;
  execute(siteKey: string, options: { action: string }): Promise<string>;
}
type WindowWithGrecaptcha = Window & { grecaptcha?: GrecaptchaApi };
const win = window as WindowWithGrecaptcha;

beforeEach(() => {
  delete win.grecaptcha;
  document.getElementById("google-recaptcha-api")?.remove();
});

afterEach(() => {
  delete win.grecaptcha;
  document.getElementById("google-recaptcha-api")?.remove();
  vi.restoreAllMocks();
});

describe("RecaptchaWidget", () => {
  it("renders a hidden anchor span when siteKey is set", () => {
    const wrapper = mount(RecaptchaWidget, { props: { siteKey: "test-site-key" } });
    expect(wrapper.find(".recaptcha-v3-anchor").exists()).toBe(true);
  });

  it("renders nothing when siteKey is empty", () => {
    const wrapper = mount(RecaptchaWidget, { props: { siteKey: "" } });
    expect(wrapper.find(".recaptcha-v3-anchor").exists()).toBe(false);
  });

  it("emits ready once window.grecaptcha becomes usable", async () => {
    win.grecaptcha = {
      ready: (cb) => cb(),
      execute: vi.fn().mockResolvedValue("token-abc"),
    };
    const wrapper = mount(RecaptchaWidget, { props: { siteKey: "test-site-key" } });
    (wrapper.vm as unknown as { ensureReady(): void }).ensureReady();
    await wrapper.vm.$nextTick();

    expect(wrapper.emitted("ready")).toHaveLength(1);
  });

  it("injects the recaptcha script tag with the site key when grecaptcha is not yet present", () => {
    // happy-dom refuses to actually fetch external <script src> tags, so we
    // capture the appendChild call instead of letting it really attach the
    // node to the live document (which would trigger a noisy, unrelated
    // "JavaScript file loading is disabled" rejection).
    const appendChildSpy = vi
      .spyOn(document.head, "appendChild")
      .mockImplementation((node) => node);

    const wrapper = mount(RecaptchaWidget, { props: { siteKey: "my-site-key" } });
    (wrapper.vm as unknown as { ensureReady(): void }).ensureReady();

    expect(appendChildSpy).toHaveBeenCalledTimes(1);
    const script = appendChildSpy.mock.calls[0]?.[0] as HTMLScriptElement;
    expect(script.id).toBe("google-recaptcha-api");
    expect(script.src).toContain("my-site-key");
  });

  it("resolves execute() with the verification token and emits verify", async () => {
    win.grecaptcha = {
      ready: (cb) => cb(),
      execute: vi.fn().mockResolvedValue("verified-token"),
    };
    const wrapper = mount(RecaptchaWidget, { props: { siteKey: "test-site-key", action: "signup" } });
    const vm = wrapper.vm as unknown as { execute(action?: string): Promise<string> };

    const token = await vm.execute();

    expect(token).toBe("verified-token");
    expect(win.grecaptcha?.execute).toHaveBeenCalledWith("test-site-key", { action: "signup" });
    expect(wrapper.emitted("verify")).toEqual([["verified-token"]]);
  });

  it("rejects and emits both expire and error when grecaptcha returns an empty token", async () => {
    // An empty token is thrown *inside* execute()'s own try block, so its catch
    // also fires: emits "expire" first, then "error", then rethrows the same error.
    win.grecaptcha = {
      ready: (cb) => cb(),
      execute: vi.fn().mockResolvedValue(""),
    };
    const wrapper = mount(RecaptchaWidget, { props: { siteKey: "test-site-key" } });
    const vm = wrapper.vm as unknown as { execute(action?: string): Promise<string> };

    await expect(vm.execute()).rejects.toThrow("empty token");
    expect(wrapper.emitted("expire")).toHaveLength(1);
    expect(wrapper.emitted("error")).toHaveLength(1);
  });

  it("rejects and emits error when execute() is called without a siteKey", async () => {
    win.grecaptcha = {
      ready: (cb) => cb(),
      execute: vi.fn().mockResolvedValue("token"),
    };
    const wrapper = mount(RecaptchaWidget, { props: { siteKey: "test-site-key" } });
    const vm = wrapper.vm as unknown as { execute(action?: string): Promise<string> };

    // Prime isReady=true with a successful call first, so the second call below
    // skips the (real, up-to-6s) grecaptcha-readiness poll and hits the
    // siteKey guard synchronously instead.
    await vm.execute();
    await wrapper.setProps({ siteKey: "" });

    await expect(vm.execute()).rejects.toThrow("not ready");
    expect(wrapper.emitted("error")).toHaveLength(1);
  });
});
