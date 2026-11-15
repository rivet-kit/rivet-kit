import fs from "node:fs";
import { BUILTIN_GLYPHS } from "../packages/core/dist/index.js";

let out = `/// Official SVG glyphs for Rivet Kit.

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct IconGlyph {
    pub name: &'static str,
    pub view_box: &'static str,
    pub inner_svg: &'static str,
    pub default_size: u32,
}

pub const ICONS: &[IconGlyph] = &[
`;

for (const [name, glyph] of Object.entries(BUILTIN_GLYPHS)) {
  const innerElements = glyph.elements
    .map((el) => {
      const attrs = Object.entries(el.attrs)
        .map(([k, v]) => `${k}="${v}"`)
        .join(" ");
      return `<${el.tag} ${attrs} />`;
    })
    .join("");
  const g = `<g stroke="${glyph.stroke || "currentColor"}" stroke-width="${glyph.strokeWidth || 1.8}" stroke-linecap="${glyph.strokeLinecap || "round"}" stroke-linejoin="${glyph.strokeLinejoin || "round"}" fill="${glyph.fill || "none"}">${innerElements}</g>`;
  const escapedG = g.replace(/"/g, '\\"');
  out += `    IconGlyph { name: "${name}", view_box: "0 0 24 24", inner_svg: "${escapedG}", default_size: 20 },\n`;
}

out += `];

/// Looks up an icon glyph by its identifier.
pub fn get_glyph(name: &str) -> Option<&'static IconGlyph> {
    ICONS.iter().find(|i| i.name == name)
}

/// Renders an SVG icon markup string.
pub fn render_svg(name: &str, size: Option<u32>, class_name: Option<&str>) -> Option<String> {
    let glyph = get_glyph(name)?;
    let sz = size.unwrap_or(glyph.default_size);
    let extra_class = match class_name {
        Some(c) if !c.is_empty() => format!(" {}", c),
        _ => String::new(),
    };
    Some(format!(
        r#"<svg xmlns="http://www.w3.org/2000/svg" width="{}" height="{}" viewBox="{}" fill="none" class="hf-icon rk-icon{}" aria-hidden="true">{}</svg>"#,
        sz, sz, glyph.view_box, extra_class, glyph.inner_svg
    ))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_icons() {
        assert_eq!(ICONS.len(), ${Object.keys(BUILTIN_GLYPHS).length});
        let check = get_glyph("check").expect("check icon should exist");
        assert_eq!(check.name, "check");
        assert_eq!(check.default_size, 20);

        let svg = render_svg("check", Some(16), Some("custom-icon")).unwrap();
        assert!(svg.contains(r#"width="16""#));
        assert!(svg.contains("hf-icon rk-icon custom-icon"));
        assert!(svg.contains("<g stroke="));
    }
}
`;

fs.writeFileSync("crates/rivet-kit/src/icons.rs", out, "utf8");
console.log(
  `Generated crates/rivet-kit/src/icons.rs with ${Object.keys(BUILTIN_GLYPHS).length} icons!`,
);
