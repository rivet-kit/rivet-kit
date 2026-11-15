import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, it, expect, beforeAll } from "vitest";
import Button from "../components/Button.astro";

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

describe("Astro Button Adversarial Combinations & Parity", () => {
  let container: AstroContainer;

  beforeAll(async () => {
    container = await AstroContainer.create();
  });

  for (const variant of VARIANTS) {
    for (const severity of SEVERITIES) {
      it(`renders orthogonal combination variant="${variant}" and severity="${severity}" concurrently`, async () => {
        const html = await container.renderToString(Button, {
          props: { label: "Test", variant, severity },
        });
        expect(html).toContain("hf-btn");
        expect(html).toContain(`hf-btn--${variant}`);
        expect(html).toContain(`hf-btn--${severity}`);
      });
    }
  }

  it("normalizes severity='warning' to 'warn' with all variants", async () => {
    for (const variant of VARIANTS) {
      const html = await container.renderToString(Button, {
        props: { label: "Test", variant, severity: "warning" as any },
      });
      expect(html).toContain(`hf-btn--${variant}`);
      expect(html).toContain("hf-btn--warn");
    }
  });

  it("handles legacy contract where severity is passed as variant", async () => {
    for (const s of [...SEVERITIES, "warning"]) {
      const html = await container.renderToString(Button, {
        props: { label: "Test", variant: s as any },
      });
      expect(html).toContain("hf-btn--solid");
      const expectedSev = s === "warning" ? "warn" : s;
      expect(html).toContain(`hf-btn--${expectedSev}`);
    }
  });

  it("normalizes size small and large", async () => {
    const htmlSm = await container.renderToString(Button, {
      props: { label: "Test", size: "small" as any },
    });
    expect(htmlSm).toContain("hf-btn--sm");
    const htmlLg = await container.renderToString(Button, {
      props: { label: "Test", size: "large" as any },
    });
    expect(htmlLg).toContain("hf-btn--lg");
  });
});
