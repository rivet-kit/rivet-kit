use rivet_kit::{render_button, ButtonProps, ButtonVariant, Severity, Size};

fn main() {
    let html = render_button(&ButtonProps {
        label: Some("Parity Check"),
        variant: ButtonVariant::Solid,
        severity: Severity::Primary,
        size: Size::Medium,
        icon: Some("check"),
        ..Default::default()
    });
    print!("{}", html);
}
