//! Design tokens for the Rivet Kit design system.

/// Brand, surface, and text color hex constants.
pub mod colors {
    /// Forest green tint 50 (lightest background wash).
    pub const PRIMARY_50: &str = "#edfbf1";
    /// Forest green tint 100.
    pub const PRIMARY_100: &str = "#d4f5de";
    /// Forest green tint 200.
    pub const PRIMARY_200: &str = "#a8e5b8";
    /// Forest green tint 300.
    pub const PRIMARY_300: &str = "#76cf91";
    /// Forest green tint 400.
    pub const PRIMARY_400: &str = "#52b46e";
    /// Forest green primary 500 (core brand accent).
    pub const PRIMARY_500: &str = "#3a9153";
    /// Forest green shade 600 (hover / emphasis).
    pub const PRIMARY_600: &str = "#2a6b3c";
    /// Forest green shade 700.
    pub const PRIMARY_700: &str = "#1e4d2b";
    /// Forest green shade 800.
    pub const PRIMARY_800: &str = "#163a21";
    /// Forest green shade 900.
    pub const PRIMARY_900: &str = "#0f2916";
    /// Forest green shade 950 (darkest accent).
    pub const PRIMARY_950: &str = "#061209";

    /// Default light-mode page surface background.
    pub const SURFACE_LIGHT: &str = "#ffffff";
    /// Default dark-mode page surface background.
    pub const SURFACE_DARK: &str = "#0c1a10";
    /// Muted secondary surface background.
    pub const SURFACE_MUTED: &str = "#f8fbf8";
    /// Elevated dark-mode surface background (cards, dialogs, popovers).
    pub const SURFACE_ELEVATED: &str = "#112016";

    /// Primary foreground text color in light mode.
    pub const TEXT_LIGHT: &str = "#173124";
    /// Primary foreground text color in dark mode.
    pub const TEXT_DARK: &str = "#ecfff1";
}

/// Border radius scale constants.
pub mod radii {
    /// Small border radius (`0.25rem`).
    pub const SM: &str = "0.25rem";
    /// Medium border radius (`0.375rem`).
    pub const MD: &str = "0.375rem";
    /// Large border radius (`0.5rem`).
    pub const LG: &str = "0.5rem";
    /// Pill / circular border radius (`9999px`).
    pub const FULL: &str = "9999px";
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_tokens() {
        assert_eq!(colors::PRIMARY_500, "#3a9153");
        assert_eq!(colors::SURFACE_LIGHT, "#ffffff");
    }
}
