/**
 * Script-loading, polling and execute()-waiting paths of RecaptchaWidget,
 * driven with fake timers (#257). The basic render/execute cases live in
 * RecaptchaWidget.test.ts.
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import RecaptchaWidget from "../../components/RecaptchaWidget.vue";

interface GrecaptchaApi {
  ready(callback: () => void): void;
  execute(siteKey: string, options: { action: string }): Promise<string>;
}
type WindowWithGrecaptcha = Window & { grecaptcha?: GrecaptchaApi };
const win = window as WindowWithGrecaptcha;

type Widget = { execute(action?: string): Promise<string>; ensureReady(): void };

const script = () => document.getElementById("google-recaptcha-api") as HTMLScriptElement | null;

// happy-dom fires a script's onerror synchronously inside appendChild (it
// won't fetch external JS), so capture the widget's handlers as the script is
// appended and let the test decide whether it "loaded" or "failed".
let captured: { load: () => void; fail: () => void } | undefined;
const takeHandlers = () => {
  if (!captured) throw new Error("no recaptcha script was injected");
  return captured;
};
const realAppendChild = document.head.appendChild.bind(document.head);
const installGrecaptcha = (token = "tok") => {
  const api = { ready: (cb: () => void) => cb(), execute: vi.fn().mockResolvedValue(token) };
  win.grecaptcha = api;
  return api;
};
const widget = (props: { siteKey: string; action?: string } = { siteKey: "key" }) => {
  const w = mount(RecaptchaWidget, { props });
  return { w, api: w.vm as unknown as Widget };
};

beforeEach(() => {
  vi.useFakeTimers();
  delete win.grecaptcha;
  script()?.remove();
  captured = undefined;
  vi.spyOn(document.head, "appendChild").mockImplementation(<T extends Node>(node: T): T => {
    if (node instanceof HTMLScriptElement && node.id === "google-recaptcha-api") {
      const { onload, onerror } = node;
      captured = {
        load: () => onload?.call(node, new Event("load")),
        fail: () => onerror?.call(node, new Event("error")),
      };
      node.onload = null;
      node.onerror = null;
    }
    return realAppendChild(node);
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
  delete win.grecaptcha;
  script()?.remove();
});

describe("RecaptchaWidget loading", () => {
  it("does nothing in ensureReady() without a site key", () => {
    widget({ siteKey: "" }).api.ensureReady();
    expect(script()).toBeNull();
  });

  it("injects the script once and becomes ready after it loads", () => {
    const { w, api } = widget();
    api.ensureReady();
    api.ensureReady();
    expect(document.querySelectorAll("#google-recaptcha-api")).toHaveLength(1);
    expect(script()?.src).toContain("render=key");

    takeHandlers().load();
    expect(w.emitted("ready")).toBeUndefined();
    installGrecaptcha();
    vi.advanceTimersByTime(150);
    expect(w.emitted("ready")).toHaveLength(1);
  });

  it("emits ready only once", () => {
    installGrecaptcha();
    const { w, api } = widget();
    api.ensureReady();
    api.ensureReady();
    expect(w.emitted("ready")).toHaveLength(1);
  });

  it("reports a script load failure as error + unavailable, once", () => {
    const { w, api } = widget();
    api.ensureReady();
    const { fail } = takeHandlers();
    fail();
    fail();
    expect(w.emitted("error")).toHaveLength(2);
    expect(w.emitted("unavailable")).toHaveLength(1);
  });

  it("gives up after 40 polls if grecaptcha never appears", () => {
    document.head.appendChild(Object.assign(document.createElement("script"), { id: "google-recaptcha-api" }));
    const { w, api } = widget();
    api.ensureReady();
    vi.advanceTimersByTime(150 * 39);
    expect(w.emitted("unavailable")).toBeUndefined();
    vi.advanceTimersByTime(150);
    expect(w.emitted("unavailable")).toHaveLength(1);
    expect(w.emitted("error")).toHaveLength(1);
  });

  it("stops polling when unmounted", () => {
    document.head.appendChild(Object.assign(document.createElement("script"), { id: "google-recaptcha-api" }));
    const { w, api } = widget();
    api.ensureReady();
    w.unmount();
    vi.advanceTimersByTime(150 * 50);
    expect(w.emitted("unavailable")).toBeUndefined();
  });
});

describe("RecaptchaWidget execute()", () => {
  it("waits for grecaptcha to load, then resolves with the token", async () => {
    const { w, api } = widget({ siteKey: "key", action: "signup" });
    const pending = api.execute();
    takeHandlers().load();
    const grecaptcha = installGrecaptcha("t-1");

    await vi.advanceTimersByTimeAsync(300);

    await expect(pending).resolves.toBe("t-1");
    expect(grecaptcha.execute).toHaveBeenCalledWith("key", { action: "signup" });
    expect(w.emitted("verify")).toEqual([["t-1"]]);
  });

  it("passes an explicit action and defaults to 'submit'", async () => {
    const grecaptcha = installGrecaptcha();
    const { api } = widget();
    api.ensureReady();
    await api.execute();
    await api.execute("newsletter");
    expect(grecaptcha.execute.mock.calls.map((c) => c[1])).toEqual([{ action: "submit" }, { action: "newsletter" }]);
  });

  it("rejects once loading is known to have failed", async () => {
    const { api } = widget();
    const pending = api.execute();
    const assertion = expect(pending).rejects.toThrow("reCAPTCHA unavailable");
    takeHandlers().fail();
    await vi.advanceTimersByTimeAsync(100);
    await assertion;
  });

  it("rejects after its 6s deadline if grecaptcha never becomes ready", async () => {
    const { api } = widget({ siteKey: "" });
    const pending = api.execute();
    const assertion = expect(pending).rejects.toThrow("reCAPTCHA unavailable");
    await vi.advanceTimersByTimeAsync(6200);
    await assertion;
  });

  it("wraps a non-Error rejection from grecaptcha", async () => {
    installGrecaptcha().execute.mockRejectedValue("boom");
    const { w, api } = widget();
    api.ensureReady();
    await expect(api.execute()).rejects.toThrow("reCAPTCHA execution failed");
    expect(w.emitted("error")).toHaveLength(1);
  });

  it("rejects if grecaptcha disappears after becoming ready", async () => {
    installGrecaptcha();
    const { w, api } = widget();
    api.ensureReady();
    delete win.grecaptcha;
    await expect(api.execute()).rejects.toThrow("reCAPTCHA is not ready");
    expect(w.emitted("error")).toHaveLength(1);
  });

  // Regression: execute()'s wait loop and the script poller shared one timer
  // handle, and markReady() cleared it — so readiness arriving through the
  // poller could cancel execute()'s own pending tick and hang it forever.
  it("still resolves when readiness arrives via the poller while execute() waits", async () => {
    document.head.appendChild(Object.assign(document.createElement("script"), { id: "google-recaptcha-api" }));
    const { api } = widget();
    const pending = api.execute();
    let settled = false;
    pending.then(() => (settled = true), () => (settled = true));

    // Let execute()'s wait loop schedule its next tick, then make grecaptcha
    // available so the poller's next run calls markReady().
    await vi.advanceTimersByTimeAsync(100);
    installGrecaptcha("late");
    await vi.advanceTimersByTimeAsync(6500);

    expect(settled).toBe(true);
    await expect(pending).resolves.toBe("late");
  });
});
