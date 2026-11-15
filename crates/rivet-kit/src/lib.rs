//! # Rivet Kit for Rust
//!
//! Official Rust crate for Rivet Kit: universal design tokens, compiled CSS stylesheets,
//! SVG icon glyphs, and server-side component renderers.
//!
//! ## Features
//!
//! - **CSS Integration**: Inlined full stylesheet via [`css::STYLE_CSS`] and theme custom properties via [`css::THEME_CSS`].
//! - **48 SVG Icons**: Embedded vector icons accessible via [`icons::get_glyph`] and [`icons::render_svg`].
//! - **Components**: Type-safe HTML component renderers for buttons, badges, and cards with dual BEM classes.

pub mod components;
pub mod css;
pub mod icons;
pub mod tokens;

pub use components::{
    render_badge, render_button, render_card, BadgeProps, ButtonProps, ButtonVariant, CardProps,
    Severity, Size,
};
pub use css::{get_embedded_css, STYLE_CSS, THEME_CSS};
pub use icons::{get_glyph, render_svg, IconGlyph, ICONS};
