# rivet-kit (Rust Crate)

Official Rust ecosystem crate for **Rivet Kit**: universal design tokens, embedded CSS, SVG icon glyphs, and SSR component renderers.

## Features

- **Embedded CSS**: Full compiled CSS (`STYLE_CSS` and `THEME_CSS`) ready to serve or inline into HTML responses.
- **48 SVG Icon Glyphs**: Zero-allocation, lightweight SVG renderers via `render_svg("check", Some(20), None)`.
- **Component Renderers**: Type-safe HTML generators for `Button`, `Badge`, and `Card` matching Rivet Kit's dual BEM (`hf-*` and `rk-*`) contract.

## Usage

```rust
use rivet_kit::{render_button, ButtonProps, ButtonVariant, Severity, Size, STYLE_CSS};

fn main() {
    let btn_html = render_button(&ButtonProps {
        label: Some("Save Changes"),
        variant: ButtonVariant::Solid,
        severity: Severity::Primary,
        size: Size::Medium,
        icon: Some("check"),
        ..Default::default()
    });

    println!("{}", btn_html);
}
```
