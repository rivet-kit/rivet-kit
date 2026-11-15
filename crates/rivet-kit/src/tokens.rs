/// Design tokens for the Rivet Kit design system.
pub mod colors {
    pub const PRIMARY_50: &str = "#edfbf1";
    pub const PRIMARY_100: &str = "#d4f5de";
    pub const PRIMARY_200: &str = "#a8e5b8";
    pub const PRIMARY_300: &str = "#76cf91";
    pub const PRIMARY_400: &str = "#52b46e";
    pub const PRIMARY_500: &str = "#3a9153";
    pub const PRIMARY_600: &str = "#2a6b3c";
    pub const PRIMARY_700: &str = "#1e4d2b";
    pub const PRIMARY_800: &str = "#163a21";
    pub const PRIMARY_900: &str = "#0f2916";
    pub const PRIMARY_950: &str = "#061209";

    pub const SURFACE_LIGHT: &str = "#ffffff";
    pub const SURFACE_DARK: &str = "#0c1a10";
    pub const SURFACE_MUTED: &str = "#f8fbf8";
    pub const SURFACE_ELEVATED: &str = "#112016";

    pub const TEXT_LIGHT: &str = "#173124";
    pub const TEXT_DARK: &str = "#ecfff1";
}

pub mod radii {
    pub const SM: &str = "0.25rem";
    pub const MD: &str = "0.375rem";
    pub const LG: &str = "0.5rem";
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
