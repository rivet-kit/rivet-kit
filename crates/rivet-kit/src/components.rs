use crate::icons::render_svg;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum ButtonVariant {
    #[default]
    Solid,
    Outlined,
    Ghost,
    Link,
    Text,
}

impl ButtonVariant {
    pub fn as_class(&self) -> &'static str {
        match self {
            Self::Solid => "hf-btn--solid",
            Self::Outlined => "hf-btn--outlined",
            Self::Ghost => "hf-btn--ghost",
            Self::Link => "hf-btn--link",
            Self::Text => "hf-btn--text",
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum Severity {
    #[default]
    Primary,
    Secondary,
    Success,
    Info,
    Warn,
    Danger,
    Contrast,
}

impl Severity {
    pub fn as_btn_class(&self) -> &'static str {
        match self {
            Self::Primary => "hf-btn--primary",
            Self::Secondary => "hf-btn--secondary",
            Self::Success => "hf-btn--success",
            Self::Info => "hf-btn--info",
            Self::Warn => "hf-btn--warn",
            Self::Danger => "hf-btn--danger",
            Self::Contrast => "hf-btn--contrast",
        }
    }

    pub fn as_badge_class(&self) -> &'static str {
        match self {
            Self::Primary => "hf-badge--primary",
            Self::Secondary => "hf-badge--secondary",
            Self::Success => "hf-badge--success",
            Self::Info => "hf-badge--info",
            Self::Warn => "hf-badge--warn",
            Self::Danger => "hf-badge--danger",
            Self::Contrast => "hf-badge--contrast",
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum Size {
    Small,
    #[default]
    Medium,
    Large,
}

impl Size {
    pub fn as_btn_class(&self) -> &'static str {
        match self {
            Self::Small => "hf-btn--sm",
            Self::Medium => "hf-btn--md",
            Self::Large => "hf-btn--lg",
        }
    }

    pub fn as_badge_class(&self) -> &'static str {
        match self {
            Self::Small => "hf-badge--small",
            Self::Medium => "hf-badge--medium",
            Self::Large => "hf-badge--large",
        }
    }
}

#[derive(Debug, Clone, Default)]
pub struct ButtonProps<'a> {
    pub label: Option<&'a str>,
    pub variant: ButtonVariant,
    pub severity: Severity,
    pub size: Size,
    pub icon: Option<&'a str>,
    pub disabled: bool,
    pub class_name: Option<&'a str>,
    pub id: Option<&'a str>,
}

pub fn render_button(props: &ButtonProps) -> String {
    let mut classes = vec![
        "hf-btn",
        "rk-btn",
        props.variant.as_class(),
        props.severity.as_btn_class(),
        props.size.as_btn_class(),
    ];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }

    let class_str = classes.join(" ");
    let id_attr = match props.id {
        Some(id) => format!(r#" id="{}""#, id),
        None => String::new(),
    };
    let disabled_attr = if props.disabled { " disabled" } else { "" };

    let icon_html = match props.icon {
        Some(icon_name) => render_svg(icon_name, Some(18), None).unwrap_or_default(),
        None => String::new(),
    };

    let label_html = match props.label {
        Some(lbl) => format!(r#"<span class="hf-btn__label">{}</span>"#, lbl),
        None => String::new(),
    };

    format!(
        r#"<button type="button" class="{}"{}{}>{}{}</button>"#,
        class_str, id_attr, disabled_attr, icon_html, label_html
    )
}

#[derive(Debug, Clone, Default)]
pub struct BadgeProps<'a> {
    pub value: Option<&'a str>,
    pub severity: Severity,
    pub size: Size,
    pub dot: bool,
    pub pill: bool,
    pub class_name: Option<&'a str>,
}

pub fn render_badge(props: &BadgeProps) -> String {
    let mut classes = vec![
        "hf-badge",
        "rk-badge",
        props.severity.as_badge_class(),
        props.size.as_badge_class(),
    ];
    if props.dot {
        classes.push("hf-badge--dot");
    }
    if props.pill {
        classes.push("hf-badge--pill");
    }
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }

    let class_str = classes.join(" ");
    let content = if props.dot {
        ""
    } else {
        props.value.unwrap_or_default()
    };

    format!(r#"<span class="{}">{}</span>"#, class_str, content)
}

#[derive(Debug, Clone, Default)]
pub struct CardProps<'a> {
    pub title: Option<&'a str>,
    pub sub_title: Option<&'a str>,
    pub content: Option<&'a str>,
    pub footer: Option<&'a str>,
    pub class_name: Option<&'a str>,
}

pub fn render_card(props: &CardProps) -> String {
    let mut classes = vec!["hf-card", "rk-card"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let class_str = classes.join(" ");

    let mut inner = String::new();
    if let Some(t) = props.title {
        inner.push_str(&format!(r#"<div class="hf-card__title">{}</div>"#, t));
    }
    if let Some(st) = props.sub_title {
        inner.push_str(&format!(r#"<div class="hf-card__subtitle">{}</div>"#, st));
    }
    if let Some(c) = props.content {
        inner.push_str(&format!(r#"<div class="hf-card__content">{}</div>"#, c));
    }
    if let Some(f) = props.footer {
        inner.push_str(&format!(r#"<div class="hf-card__footer">{}</div>"#, f));
    }

    format!(r#"<div class="{}">{}</div>"#, class_str, inner)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_render_button() {
        let btn = render_button(&ButtonProps {
            label: Some("Click me"),
            severity: Severity::Primary,
            variant: ButtonVariant::Solid,
            size: Size::Medium,
            icon: Some("check"),
            ..Default::default()
        });
        assert!(btn.contains("hf-btn rk-btn"));
        assert!(btn.contains("hf-btn--solid"));
        assert!(btn.contains("hf-btn--primary"));
        assert!(btn.contains("hf-btn--md"));
        assert!(btn.contains(r#"<span class="hf-btn__label">Click me</span>"#));
        assert!(btn.contains("<svg"));
    }

    #[test]
    fn test_render_badge() {
        let badge = render_badge(&BadgeProps {
            value: Some("99+"),
            severity: Severity::Warn,
            size: Size::Large,
            ..Default::default()
        });
        assert!(badge.contains("hf-badge rk-badge"));
        assert!(badge.contains("hf-badge--warn"));
        assert!(badge.contains("hf-badge--large"));
        assert!(badge.contains("99+"));
    }

    #[test]
    fn test_render_card() {
        let card = render_card(&CardProps {
            title: Some("Card Title"),
            content: Some("Card Body"),
            ..Default::default()
        });
        assert!(card.contains("hf-card rk-card"));
        assert!(card.contains(r#"<div class="hf-card__title">Card Title</div>"#));
        assert!(card.contains(r#"<div class="hf-card__content">Card Body</div>"#));
    }
}
