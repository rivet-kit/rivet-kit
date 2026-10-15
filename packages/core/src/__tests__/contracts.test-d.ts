import { describe, it, expectTypeOf } from "vitest";
import type { ComponentSeverity, ComponentSize } from "../theme/theme.types";
import type { BaseBadgeProps } from "../components/badge.types";
import type { BaseButtonProps } from "../components/button.types";
import type { BaseCardProps } from "../components/card.types";
import type { BaseHfIconProps } from "../components/hf-icon.types";
import type { IconToken } from "../icons/icon.types";

describe("Core Contract Type Specifications (test-d)", () => {
  it("enforces exact union for ComponentSeverity without arbitrary string widening", () => {
    type ExpectedSeverity =
      | "primary"
      | "secondary"
      | "success"
      | "info"
      | "warn"
      | "danger"
      | "contrast";

    expectTypeOf<ComponentSeverity>().toEqualTypeOf<ExpectedSeverity>();
    expectTypeOf<ComponentSeverity>().not.toEqualTypeOf<string>();
  });

  it("enforces BaseBadgeProps severity strictness", () => {
    expectTypeOf<BaseBadgeProps["severity"]>().not.toEqualTypeOf<string>();
    expectTypeOf<BaseBadgeProps["severity"]>().toMatchTypeOf<
      ComponentSeverity | "error" | undefined
    >();
  });

  it("enforces BaseButtonProps size strictness", () => {
    expectTypeOf<BaseButtonProps["size"]>().toMatchTypeOf<
      ComponentSize | "small" | "large" | undefined
    >();
    expectTypeOf<BaseButtonProps["size"]>().not.toEqualTypeOf<string>();
  });

  it("enforces BaseCardProps subtitle specification", () => {
    expectTypeOf<BaseCardProps>().toHaveProperty("subtitle");
    expectTypeOf<BaseCardProps<string>["subtitle"]>().toEqualTypeOf<string | undefined>();
  });

  it("enforces BaseHfIconProps token accepts valid IconToken keys", () => {
    expectTypeOf<BaseHfIconProps["token"]>().toEqualTypeOf<IconToken | undefined>();
    expectTypeOf<BaseHfIconProps["token"]>().not.toEqualTypeOf<string>();
  });
});
