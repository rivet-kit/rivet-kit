//! Official SVG glyphs and renderer for Rivet Kit's 48 built-in icons.

use crate::escape::escape_html;

/// Metadata and SVG path definition for a Rivet Kit icon glyph.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct IconGlyph {
    /// Canonical icon identifier (e.g. `"check"`, `"sun"`, `"shield"`).
    pub name: &'static str,
    /// SVG `viewBox` attribute value.
    pub view_box: &'static str,
    /// Inner SVG markup rendered inside the `<svg>` root element.
    pub inner_svg: &'static str,
    /// Default pixel width and height when no explicit size is supplied.
    pub default_size: u32,
}

/// Complete catalog of all 48 embedded Rivet Kit SVG icon glyphs.
pub const ICONS: &[IconGlyph] = &[
    IconGlyph { name: "sun", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"4.2\" /><path d=\"M12 2.8v2.3M12 18.9v2.3M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.8 12h2.3M18.9 12h2.3M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7\" /></g>", default_size: 20 },
    IconGlyph { name: "moon", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M15.5 2.8a9.2 9.2 0 1 0 5.7 15.9A8.5 8.5 0 0 1 15.5 2.8z\" /></g>", default_size: 20 },
    IconGlyph { name: "palette", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 3.2a8.8 8.8 0 1 0 0 17.6h1.1a2.4 2.4 0 0 0 0-4.8h-1a1.8 1.8 0 0 1 0-3.6h2.1a6 6 0 0 0 0-12H12z\" /><circle cx=\"7.8\" cy=\"9\" r=\"1\" fill=\"currentColor\" stroke=\"none\" /><circle cx=\"10.7\" cy=\"7.2\" r=\"1\" fill=\"currentColor\" stroke=\"none\" /><circle cx=\"14\" cy=\"7.1\" r=\"1\" fill=\"currentColor\" stroke=\"none\" /></g>", default_size: 20 },
    IconGlyph { name: "menu", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M4 7.5h16M4 12h16M4 16.5h16\" /></g>", default_size: 20 },
    IconGlyph { name: "user", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><circle cx=\"12\" cy=\"8.3\" r=\"3.1\" /><path d=\"M5.4 19.5a6.6 6.6 0 0 1 13.2 0\" /></g>", default_size: 20 },
    IconGlyph { name: "heart", view_box: "0 0 24 24", inner_svg: "<g stroke=\"none\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"currentColor\"><path d=\"M12 20.8c-4.7-3.7-7.5-6.3-7.5-9.7A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.5 3.3c0 3.4-2.8 6-7.5 9.7z\" /></g>", default_size: 20 },
    IconGlyph { name: "book", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M5.5 4.5h9.3a3 3 0 0 1 3 3V19H8.5a3 3 0 0 0-3 3V4.5z\" /><path d=\"M8.5 4.5v14.5\" /></g>", default_size: 20 },
    IconGlyph { name: "chartBar", view_box: "0 0 24 24", inner_svg: "<g stroke=\"none\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"currentColor\"><rect x=\"4.5\" y=\"12\" width=\"3\" height=\"7\" rx=\"1\" /><rect x=\"10.5\" y=\"9\" width=\"3\" height=\"10\" rx=\"1\" /><rect x=\"16.5\" y=\"6\" width=\"3\" height=\"13\" rx=\"1\" /></g>", default_size: 20 },
    IconGlyph { name: "signOut", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M9 20H5.8A1.8 1.8 0 0 1 4 18.2V5.8A1.8 1.8 0 0 1 5.8 4H9\" /><path d=\"M14 16l4-4-4-4\" /><path d=\"M9.5 12H18\" /></g>", default_size: 20 },
    IconGlyph { name: "arrowLeft", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M19 12H6\" /><path d=\"M11 17l-5-5 5-5\" /></g>", default_size: 20 },
    IconGlyph { name: "crown", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M4 18h16l-1.2-8.5-4.4 3.2L12 7.6 9.6 12.7 5.2 9.5z\" /><path d=\"M4.8 20h14.4\" strokeLinecap=\"round\" /></g>", default_size: 20 },
    IconGlyph { name: "check", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M5.5 12.5l4.2 4.2L18.5 8\" /></g>", default_size: 20 },
    IconGlyph { name: "plus", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 5v14M5 12h14\" /></g>", default_size: 20 },
    IconGlyph { name: "spinner", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 4a8 8 0 1 1-5.7 2.3\" opacity=\"0.35\" /><path d=\"M12 4a8 8 0 0 1 5.7 2.3\" /></g>", default_size: 20 },
    IconGlyph { name: "inbox", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M4.5 6.5h15l.8 9.8a1.8 1.8 0 0 1-1.8 2H5.5a1.8 1.8 0 0 1-1.8-2z\" /><path d=\"M7.5 12.8h3l1.5 2h0l1.5-2h3\" /></g>", default_size: 20 },
    IconGlyph { name: "warning", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 4.5 20 19H4z\" /><path d=\"M12 9.2v4.7\" /><circle cx=\"12\" cy=\"16.3\" r=\"0.9\" fill=\"currentColor\" stroke=\"none\" /></g>", default_size: 20 },
    IconGlyph { name: "info", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"8\" /><path d=\"M12 11.2v5\" /><circle cx=\"12\" cy=\"8\" r=\"0.9\" fill=\"currentColor\" stroke=\"none\" /></g>", default_size: 20 },
    IconGlyph { name: "lock", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><rect x=\"5.5\" y=\"10.5\" width=\"13\" height=\"9\" rx=\"2\" /><path d=\"M8.5 10.5V8a3.5 3.5 0 1 1 7 0v2.5\" /></g>", default_size: 20 },
    IconGlyph { name: "sparkles", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 3.5 13.8 8 18.5 9.8 13.8 11.6 12 16.2 10.2 11.6 5.5 9.8 10.2 8z\" /><path d=\"M5 4.5v2M4 5.5h2M19 15.5v2M18 16.5h2\" /></g>", default_size: 20 },
    IconGlyph { name: "leaf", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M19.5 4.5C9 4.5 5 10.2 5 16.2c0 2 1.6 3.3 3.5 3.3 6 0 11.7-4 11.7-14.5z\" /><path d=\"M8 16c2-2.4 4.5-4.3 8.4-6.2\" /></g>", default_size: 20 },
    IconGlyph { name: "chevronDown", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"m6.5 9 5.5 5.5L17.5 9\" /></g>", default_size: 20 },
    IconGlyph { name: "list", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M9 7.5h10M9 12h10M9 16.5h10M5 7.5h.01M5 12h.01M5 16.5h.01\" /></g>", default_size: 20 },
    IconGlyph { name: "close", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M6.8 6.8 17.2 17.2M17.2 6.8 6.8 17.2\" /></g>", default_size: 20 },
    IconGlyph { name: "download", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 4.5v10.2\" /><path d=\"m8.5 11.7 3.5 3.5 3.5-3.5\" /><path d=\"M5.5 18.5h13\" /></g>", default_size: 20 },
    IconGlyph { name: "image", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><rect x=\"4.5\" y=\"5.5\" width=\"15\" height=\"13\" rx=\"2\" /><circle cx=\"9\" cy=\"10\" r=\"1.2\" /><path d=\"m19.5 15-4.5-4.5-5.5 5.5\" /></g>", default_size: 20 },
    IconGlyph { name: "heartFill", view_box: "0 0 24 24", inner_svg: "<g stroke=\"none\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"currentColor\"><path d=\"M12 20.8c-4.7-3.7-7.5-6.3-7.5-9.7A4.5 4.5 0 0 1 12 7.8a4.5 4.5 0 0 1 7.5 3.3c0 3.4-2.8 6-7.5 9.7z\" /></g>", default_size: 20 },
    IconGlyph { name: "trash", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M5.5 7.5h13\" /><path d=\"M9.2 7.5V6a1.5 1.5 0 0 1 1.5-1.5h2.6A1.5 1.5 0 0 1 14.8 6v1.5\" /><path d=\"M7.2 7.5 8 19a1.7 1.7 0 0 0 1.7 1.5h4.6A1.7 1.7 0 0 0 16 19l.8-11.5\" /><path d=\"M10 11v6M14 11v6\" /></g>", default_size: 20 },
    IconGlyph { name: "home", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M4.8 11.2 12 5l7.2 6.2\" /><path d=\"M6.5 10.2V19h11v-8.8\" /></g>", default_size: 20 },
    IconGlyph { name: "code", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"m9 8.2-3.8 3.8L9 15.8\" /><path d=\"m15 8.2 3.8 3.8-3.8 3.8\" /></g>", default_size: 20 },
    IconGlyph { name: "google", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M20 12a8 8 0 1 1-2.3-5.7\" /><path d=\"M20 12h-8\" /><path d=\"M17.7 6.3 20 8.6\" /></g>", default_size: 20 },
    IconGlyph { name: "columns", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><rect x=\"4.5\" y=\"5\" width=\"5\" height=\"14\" rx=\"1.2\" /><rect x=\"14.5\" y=\"5\" width=\"5\" height=\"14\" rx=\"1.2\" /></g>", default_size: 20 },
    IconGlyph { name: "chevronUp", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"m6.5 15 5.5-5.5 5.5 5.5\" /></g>", default_size: 20 },
    IconGlyph { name: "chevronRight", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"m9 6.5 5.5 5.5L9 17.5\" /></g>", default_size: 20 },
    IconGlyph { name: "search", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><circle cx=\"11\" cy=\"11\" r=\"5.8\" /><path d=\"m16 16 3.5 3.5\" /></g>", default_size: 20 },
    IconGlyph { name: "arrowUpRight", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M8 16 16 8\" /><path d=\"M10 8h6v6\" /></g>", default_size: 20 },
    IconGlyph { name: "slidersHorizontal", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M4.5 7.5h6M14.5 7.5h5\" /><circle cx=\"12.5\" cy=\"7.5\" r=\"2\" /><path d=\"M4.5 16.5h2M10.5 16.5h9\" /><circle cx=\"8.5\" cy=\"16.5\" r=\"2\" /></g>", default_size: 20 },
    IconGlyph { name: "link", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M9.8 14.2 14.2 9.8\" /><path d=\"M8 16a3.5 3.5 0 0 1 0-5l2-2a3.5 3.5 0 0 1 5 5l-.8.8\" /><path d=\"M16 8a3.5 3.5 0 0 1 0 5l-2 2a3.5 3.5 0 1 1-5-5l.8-.8\" /></g>", default_size: 20 },
    IconGlyph { name: "settings", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"2.8\" /><path d=\"M12 5.2v1.3M12 17.5v1.3M18.8 12h-1.3M6.5 12H5.2M16.8 7.2l-.9.9M8.1 15.9l-.9.9M16.8 16.8l-.9-.9M8.1 8.1l-.9-.9\" /></g>", default_size: 20 },
    IconGlyph { name: "thermometer", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 5.5a2 2 0 0 0-2 2V14a4 4 0 1 0 4 0V7.5a2 2 0 0 0-2-2z\" /><path d=\"M12 10.5v5\" /></g>", default_size: 20 },
    IconGlyph { name: "box", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"m12 3.8 7 4v8.4l-7 4-7-4V7.8z\" /><path d=\"M12 12.2 5 8.2M12 12.2l7-4M12 12.2v8\" /></g>", default_size: 20 },
    IconGlyph { name: "ban", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"8\" /><path d=\"m7 17 10-10\" /></g>", default_size: 20 },
    IconGlyph { name: "wave", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M3 12c1.5-3 3-3 4.5 0s3 3 4.5 0 3-3 4.5 0 3 3 4.5 0\" /><path d=\"M3 17c1.5-3 3-3 4.5 0s3 3 4.5 0 3-3 4.5 0 3 3 4.5 0\" opacity=\"0.4\" /></g>", default_size: 20 },
    IconGlyph { name: "eye", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M2 12S5.5 6 12 6s10 6 10 6-3.5 6-10 6S2 12 2 12z\" /><circle cx=\"12\" cy=\"12\" r=\"2.5\" /></g>", default_size: 20 },
    IconGlyph { name: "shield", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 3L4.5 6.5v5c0 4.4 3.3 8.5 7.5 9.5 4.2-1 7.5-5.1 7.5-9.5v-5L12 3z\" /><path d=\"m9.5 12 1.8 1.8 3.2-3.3\" /></g>", default_size: 20 },
    IconGlyph { name: "calm", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"8.5\" /><circle cx=\"12\" cy=\"12\" r=\"4\" /><path d=\"M12 3.5V6M12 18v2.5M3.5 12H6M18 12h2.5\" strokeWidth=\"1.4\" opacity=\"0.6\" /></g>", default_size: 20 },
    IconGlyph { name: "wind", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M4 8.5h10.5a3 3 0 1 0-3-3\" /><path d=\"M4 12h13.5a3 3 0 1 1-3 3\" /><path d=\"M4 15.5h7\" /></g>", default_size: 20 },
    IconGlyph { name: "lotus", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><path d=\"M12 20c0-4.4-2.5-8-6-9.5 1 4 3 7 6 9.5z\" /><path d=\"M12 20c0-4.4 2.5-8 6-9.5-1 4-3 7-6 9.5z\" /><path d=\"M12 20V9c0-2.5-1.5-4.5-3.5-5.5C9.5 7 10.5 9 12 9c1.5 0 2.5-2 3.5-5.5C13.5 4.5 12 6.5 12 9\" /></g>", default_size: 20 },
    IconGlyph { name: "fallback", view_box: "0 0 24 24", inner_svg: "<g stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"><circle cx=\"12\" cy=\"12\" r=\"8\" /><path d=\"M8.5 12h7\" /></g>", default_size: 20 },
];

/// Looks up an icon glyph by its identifier.
pub fn get_glyph(name: &str) -> Option<&'static IconGlyph> {
    ICONS.iter().find(|i| i.name == name)
}

/// Renders an SVG icon markup string for the given icon name.
///
/// Returns `None` if `name` is not found in [`ICONS`]. Any `class_name` is
/// HTML-escaped before interpolation.
///
/// ```
/// let svg = rivet_kit::render_svg("check", Some(16), Some("my-icon")).unwrap();
/// assert!(svg.contains("hf-icon rk-icon my-icon"));
/// ```
pub fn render_svg(name: &str, size: Option<u32>, class_name: Option<&str>) -> Option<String> {
    let glyph = get_glyph(name)?;
    let sz = size.unwrap_or(glyph.default_size);
    let extra_class = match class_name {
        Some(c) if !c.is_empty() => format!(" {}", escape_html(c)),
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
        assert_eq!(ICONS.len(), 48);
        let check = get_glyph("check").expect("check icon should exist");
        assert_eq!(check.name, "check");
        assert_eq!(check.default_size, 20);

        let svg = render_svg("check", Some(16), Some("custom-icon")).unwrap();
        assert!(svg.contains(r#"width="16""#));
        assert!(svg.contains("hf-icon rk-icon custom-icon"));
        assert!(svg.contains("<g stroke="));
    }
}
