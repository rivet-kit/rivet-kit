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
//!
//! ## Quick Start
//!
//! ```
//! use rivet_kit::{render_button, ButtonProps, ButtonVariant, Severity, Size};
//!
//! let html = render_button(&ButtonProps {
//!     label: Some("Launch"),
//!     variant: ButtonVariant::Solid,
//!     severity: Severity::Primary,
//!     size: Size::Medium,
//!     icon: Some("check"),
//!     ..Default::default()
//! });
//! assert!(html.contains("hf-btn rk-btn"));
//! assert!(html.contains("Launch"));
//! ```

#![deny(missing_docs)]

pub mod components;
pub mod css;
pub mod escape;
pub mod icons;
pub mod tokens;

pub use components::*;
pub use css::{get_embedded_css, STYLE_CSS, THEME_CSS};
pub use escape::escape_html;
pub use icons::{get_glyph, render_svg, IconGlyph, ICONS};
