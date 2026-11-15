import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import HfIcon from "../../components/HfIcon.vue";
import { tokenToName } from "../../icons/iconRegistry";
import type { IconName } from "../../icons/icon.types";
import iconTypesSource from "../../../../core/src/icons/icon.types.ts?raw";

// IconName is a type-only union, so read its members from the source to
// guarantee every declared name is checked, including ones added later.
const declared = (/export type IconName =([^;]+);/.exec(iconTypesSource)?.[1] ?? "")
  .split("|")
  .map((s) => s.trim().replace(/"/g, ""))
  .filter(Boolean) as IconName[];

const markup = (name?: IconName) => mount(HfIcon, { props: { name } }).find("svg").html();
const fallback = markup("fallback");

describe("HfIcon catalog", () => {
  it("finds the IconName union in icon.types.ts", () => {
    expect(declared.length).toBeGreaterThan(40);
    expect(declared).toContain("fallback");
  });

  it.each(declared.filter((n) => n !== "fallback"))(
    "%s has its own glyph, not the fallback",
    (name) => {
      expect(markup(name)).not.toBe(fallback);
    },
  );

  it("gives every icon a distinct glyph, except the known heart/heartFill alias", () => {
    const glyph = (n: IconName) => markup(n).replace(/^<svg[^>]*>/, "");
    const byGlyph = new Map<string, IconName[]>();
    for (const n of declared) byGlyph.set(glyph(n), [...(byGlyph.get(glyph(n)) ?? []), n]);
    const shared = [...byGlyph.values()].filter((names) => names.length > 1);
    // `heart` is drawn filled, identical to `heartFill` (matrix-app's own copy
    // of the icon set does the same). If an outline heart is ever drawn,
    // drop this exception.
    expect(shared).toEqual([["heart", "heartFill"]]);
  });

  it("maps every semantic token to a declared icon", () => {
    for (const name of Object.values(tokenToName)) {
      expect(declared).toContain(name);
    }
  });
});
