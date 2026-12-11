//! Embedded compiled Rivet Kit stylesheets and theme custom properties.

/// Official Rivet Kit compiled CSS bundle (includes base tokens, reset, and all 48 components).
pub const STYLE_CSS: &str = include_str!("../assets/style.css");

/// Official Rivet Kit theme CSS (CSS custom properties for light and dark modes).
pub const THEME_CSS: &str = include_str!("../assets/theme.css");

/// Returns the complete combined CSS string (theme + styles) for inlining in SSR or server templates.
///
/// ```
/// let css = rivet_kit::get_embedded_css();
/// assert!(css.contains(".hf-btn"));
/// assert!(css.contains("--color-forest-500"));
/// ```
pub fn get_embedded_css() -> String {
    format!("{}\n{}", THEME_CSS, STYLE_CSS)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_embedded_css() {
        assert!(!STYLE_CSS.is_empty());
        assert!(!THEME_CSS.is_empty());
        assert!(STYLE_CSS.contains(".hf-btn"));
        assert!(STYLE_CSS.contains(".rk-btn"));
        assert!(THEME_CSS.contains("--color-forest-500"));
    }
}
