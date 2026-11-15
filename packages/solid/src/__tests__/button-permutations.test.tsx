import { describe, it, expect } from "vitest";
import { render, screen } from "@solidjs/testing-library";
import { Button } from "../components/Button";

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

describe("Solid Button Adversarial Combinations & Parity", () => {
  for (const variant of VARIANTS) {
    for (const severity of SEVERITIES) {
      it(`renders orthogonal combination variant="${variant}" and severity="${severity}" concurrently`, () => {
        const { unmount } = render(() => (
          <Button label="Test" variant={variant} severity={severity} />
        ));
        const btn = screen.getByRole("button", { name: "Test" });
        expect(btn.classList.contains("hf-btn")).toBe(true);
        expect(btn.classList.contains(`hf-btn--${variant}`)).toBe(true);
        expect(btn.classList.contains(`hf-btn--${severity}`)).toBe(true);
        unmount();
      });
    }
  }

  it("normalizes severity='warning' to 'warn' with all variants", () => {
    for (const variant of VARIANTS) {
      const { unmount } = render(() => (
        <Button label="Test" variant={variant} severity={"warning" as any} />
      ));
      const btn = screen.getByRole("button", { name: "Test" });
      expect(btn.classList.contains(`hf-btn--${variant}`)).toBe(true);
      expect(btn.classList.contains("hf-btn--warn")).toBe(true);
      unmount();
    }
  });

  it("handles legacy contract where severity is passed as variant", () => {
    for (const s of [...SEVERITIES, "warning"]) {
      const { unmount } = render(() => (
        <Button label="Test" variant={s as any} />
      ));
      const btn = screen.getByRole("button", { name: "Test" });
      expect(btn.classList.contains("hf-btn--solid")).toBe(true);
      const expectedSev = s === "warning" ? "warn" : s;
      expect(btn.classList.contains(`hf-btn--${expectedSev}`)).toBe(true);
      unmount();
    }
  });

  it("normalizes size small and large", () => {
    const { unmount: uSm } = render(() => <Button label="Sm" size={"small" as any} />);
    const btnSm = screen.getByRole("button", { name: "Sm" });
    expect(btnSm.classList.contains("hf-btn--sm")).toBe(true);
    uSm();

    const { unmount: uLg } = render(() => <Button label="Lg" size={"large" as any} />);
    const btnLg = screen.getByRole("button", { name: "Lg" });
    expect(btnLg.classList.contains("hf-btn--lg")).toBe(true);
    uLg();
  });
});
