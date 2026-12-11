//! # Rivet Kit for Rust
//!
//! Official Rust crate for Rivet Kit: universal design tokens, compiled CSS stylesheets,
//! SVG icon glyphs, and server-side component renderers covering all 48 catalog primitives.
//!
//! ## Features
//!
//! - **CSS Integration**: Self-contained stylesheets via [`css::STYLE_CSS`] and [`css::THEME_CSS`].
//! - **48 SVG Icons**: Embedded vector icons accessible via [`icons::get_glyph`] and [`icons::render_svg`].
//! - **48 Components**: Type-safe HTML component helpers and [`components::COMPONENTS`] contract specs with dual `hf-*` / `rk-*` BEM classes.

pub mod components;
pub mod css;
pub mod escape;
pub mod icons;
pub mod tokens;

pub use components::{
    component_classes, get_component_spec, render_avatar, render_badge, render_button, render_card,
    render_chip, render_component, render_divider, render_inline_message, render_input_text,
    render_message, render_panel, render_progress_bar, render_progress_spinner, render_skeleton,
    render_stats_card, render_tag, AvatarProps, BadgeProps, ButtonProps, ButtonVariant, CardProps,
    ChipProps, ComponentSpec, Severity, Size, TagProps, COMPONENTS,
};
pub use css::{get_embedded_css, STYLE_CSS, THEME_CSS};
pub use escape::escape_html;
pub use icons::{get_glyph, render_svg, IconGlyph, ICONS};
