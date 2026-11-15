import { render } from "@testing-library/svelte";
import { describe, it, expect } from "vitest";
import Button from "../components/Button.svelte";

const VARIANTS = ["solid", "outlined", "ghost", "link"] as const;
const SEVERITIES = [
  "primary",
  "secondary",
  "success",
  "info",
  "warn",
  "danger",
  "contrast",
] as const;

describe("Svelte 5 Button Adversarial Combinations & Parity", () => {
  for (const variant of VARIANTS) {
    for (const severity of SEVERITIES) {
      it(`renders orthogonal combination variant="${variant}" and severity="${severity}" concurrently`, () => {
        const { container } = render(Button, {
          props: { label: "Test", variant, severity },
        });
        const btn = container.querySelector("button");
        expect(btn).not.toBeNull();
        expect(btn?.className).toContain("hf-btn");
        expect(btn?.className).toContain(`hf-btn--${variant}`);
        expect(btn?.className).toContain(`hf-btn--${severity}`);
      });
    }
  }

  it("normalizes severity='warning' to 'warn' with all variants", () => {
    for (const variant of VARIANTS) {
      const { container } = render(Button, {
        props: { label: "Test", variant, severity: "warning" as any },
      });
      const btn = container.querySelector("button");
      expect(btn?.className).toContain(`hf-btn--${variant}`);
      expect(btn?.className).toContain("hf-btn--warn");
    }
  });

  it("handles legacy contract where severity is passed as variant", () => {
    for (const s of [...SEVERITIES, "warning"]) {
      const { container } = render(Button, {
        props: { label: "Test", variant: s as any },
      });
      const btn = container.querySelector("button");
      expect(btn?.className).toContain("hf-btn--solid");
      const expectedSev = s === "warning" ? "warn" : s;
      expect(btn?.className).toContain(`hf-btn--${expectedSev}`);
    }
  });

  it("normalizes size small and large", () => {
    const { container: cSm } = render(Button, { props: { label: "Test", size: "small" as any } });
    expect(cSm.querySelector("button")?.className).toContain("hf-btn--sm");
    const { container: cLg } = render(Button, { props: { label: "Test", size: "large" as any } });
    expect(cLg.querySelector("button")?.className).toContain("hf-btn--lg");
  });
});
