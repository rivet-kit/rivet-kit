use crate::escape::escape_html;
use crate::icons::render_svg;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct ComponentSpec {
    pub name: &'static str,
    pub bem: &'static str,
    pub rk: &'static str,
}

pub const COMPONENTS: [ComponentSpec; 48] = [
    ComponentSpec { name: "Accordion", bem: "hf-accordion", rk: "rk-accordion" },
    ComponentSpec { name: "AppFooter", bem: "hf-app-footer", rk: "rk-app-footer" },
    ComponentSpec { name: "AppNavbar", bem: "hf-navbar", rk: "rk-navbar" },
    ComponentSpec { name: "Avatar", bem: "hf-avatar", rk: "rk-avatar" },
    ComponentSpec { name: "Badge", bem: "hf-badge", rk: "rk-badge" },
    ComponentSpec { name: "Breadcrumb", bem: "hf-breadcrumb", rk: "rk-breadcrumb" },
    ComponentSpec { name: "Button", bem: "hf-btn", rk: "rk-btn" },
    ComponentSpec { name: "Card", bem: "hf-card", rk: "rk-card" },
    ComponentSpec { name: "Carousel", bem: "hf-carousel", rk: "rk-carousel" },
    ComponentSpec { name: "Checkbox", bem: "hf-checkbox", rk: "rk-checkbox" },
    ComponentSpec { name: "Chip", bem: "hf-chip", rk: "rk-chip" },
    ComponentSpec { name: "Column", bem: "hf-column", rk: "rk-column" },
    ComponentSpec { name: "DataTable", bem: "hf-datatable", rk: "rk-datatable" },
    ComponentSpec { name: "DataView", bem: "hf-dataview", rk: "rk-dataview" },
    ComponentSpec { name: "Dialog", bem: "hf-dialog", rk: "rk-dialog" },
    ComponentSpec { name: "Divider", bem: "hf-divider", rk: "rk-divider" },
    ComponentSpec { name: "Drawer", bem: "hf-drawer", rk: "rk-drawer" },
    ComponentSpec { name: "Fieldset", bem: "hf-fieldset", rk: "rk-fieldset" },
    ComponentSpec { name: "FloatLabel", bem: "hf-floatlabel", rk: "rk-floatlabel" },
    ComponentSpec { name: "HfIcon", bem: "hf-icon", rk: "rk-icon" },
    ComponentSpec { name: "Image", bem: "hf-image", rk: "rk-image" },
    ComponentSpec { name: "InlineMessage", bem: "hf-inline-message", rk: "rk-inline-message" },
    ComponentSpec { name: "InputNumber", bem: "hf-inputnumber", rk: "rk-inputnumber" },
    ComponentSpec { name: "InputText", bem: "hf-inputtext", rk: "rk-inputtext" },
    ComponentSpec { name: "Knob", bem: "hf-knob", rk: "rk-knob" },
    ComponentSpec { name: "Menu", bem: "hf-menu", rk: "rk-menu" },
    ComponentSpec { name: "Message", bem: "hf-message", rk: "rk-message" },
    ComponentSpec { name: "MultiSelect", bem: "hf-multiselect", rk: "rk-multiselect" },
    ComponentSpec { name: "Paginator", bem: "hf-paginator", rk: "rk-paginator" },
    ComponentSpec { name: "Panel", bem: "hf-panel", rk: "rk-panel" },
    ComponentSpec { name: "Password", bem: "hf-password", rk: "rk-password" },
    ComponentSpec { name: "PremiumBadge", bem: "hf-premium-badge", rk: "rk-premium-badge" },
    ComponentSpec { name: "ProgressBar", bem: "hf-progressbar", rk: "rk-progressbar" },
    ComponentSpec { name: "ProgressSpinner", bem: "hf-progress-spinner", rk: "rk-progress-spinner" },
    ComponentSpec { name: "RadioButton", bem: "hf-radiobutton", rk: "rk-radiobutton" },
    ComponentSpec { name: "Rating", bem: "hf-rating", rk: "rk-rating" },
    ComponentSpec { name: "Select", bem: "hf-select", rk: "rk-select" },
    ComponentSpec { name: "Skeleton", bem: "hf-skeleton", rk: "rk-skeleton" },
    ComponentSpec { name: "Slider", bem: "hf-slider", rk: "rk-slider" },
    ComponentSpec { name: "StatsCard", bem: "hf-stats-card", rk: "rk-stats-card" },
    ComponentSpec { name: "Steps", bem: "hf-steps", rk: "rk-steps" },
    ComponentSpec { name: "Tabs", bem: "hf-tabs", rk: "rk-tabs" },
    ComponentSpec { name: "Tag", bem: "hf-tag", rk: "rk-tag" },
    ComponentSpec { name: "Textarea", bem: "hf-textarea", rk: "rk-textarea" },
    ComponentSpec { name: "Timeline", bem: "hf-timeline", rk: "rk-timeline" },
    ComponentSpec { name: "Toast", bem: "hf-toast", rk: "rk-toast" },
    ComponentSpec { name: "ToggleSwitch", bem: "hf-toggleswitch", rk: "rk-toggleswitch" },
    ComponentSpec { name: "Toolbar", bem: "hf-toolbar", rk: "rk-toolbar" },
];

pub fn get_component_spec(name: &str) -> Option<&'static ComponentSpec> {
    COMPONENTS.iter().find(|spec| spec.name == name)
}

pub fn component_classes(name: &str, extra: Option<&str>) -> Option<String> {
    let spec = get_component_spec(name)?;
    let mut classes = format!("{} {}", spec.bem, spec.rk);
    if let Some(ext) = extra {
        let trimmed = ext.trim();
        if !trimmed.is_empty() {
            classes.push(' ');
            classes.push_str(trimmed);
        }
    }
    Some(classes)
}

pub fn render_component(
    name: &str,
    tag: &str,
    extra_class: Option<&str>,
    attrs: &[(&str, &str)],
    inner_html: &str,
) -> Option<String> {
    let classes = component_classes(name, extra_class)?;
    let safe_tag = if tag.is_empty() { "div" } else { tag };
    let mut attr_str = String::new();
    for (k, v) in attrs {
        if !k.is_empty() {
            attr_str.push_str(&format!(r#" {}="{}""#, k, v));
        }
    }
    Some(format!(
        r#"<{} class="{}"{}>{}</{}>"#,
        safe_tag, classes, attr_str, inner_html, safe_tag
    ))
}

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
    pub fn as_name(&self) -> &'static str {
        match self {
            Self::Primary => "primary",
            Self::Secondary => "secondary",
            Self::Success => "success",
            Self::Info => "info",
            Self::Warn => "warn",
            Self::Danger => "danger",
            Self::Contrast => "contrast",
        }
    }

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

    pub fn as_tag_class(&self) -> &'static str {
        match self {
            Self::Primary => "hf-tag--primary",
            Self::Secondary => "hf-tag--secondary",
            Self::Success => "hf-tag--success",
            Self::Info => "hf-tag--info",
            Self::Warn => "hf-tag--warn",
            Self::Danger => "hf-tag--danger",
            Self::Contrast => "hf-tag--contrast",
        }
    }

    pub fn as_message_class(&self) -> &'static str {
        match self {
            Self::Primary => "hf-message--info",
            Self::Secondary => "hf-message--info",
            Self::Success => "hf-message--success",
            Self::Info => "hf-message--info",
            Self::Warn => "hf-message--warn",
            Self::Danger => "hf-message--danger",
            Self::Contrast => "hf-message--info",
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

    pub fn as_avatar_class(&self) -> &'static str {
        match self {
            Self::Small => "hf-avatar--sm",
            Self::Medium => "hf-avatar--normal",
            Self::Large => "hf-avatar--large",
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

    let class_str = escape_html(&classes.join(" "));
    let id_attr = match props.id {
        Some(id) => format!(r#" id="{}""#, escape_html(id)),
        None => String::new(),
    };
    let disabled_attr = if props.disabled { " disabled" } else { "" };

    let icon_html = match props.icon {
        Some(icon_name) => render_svg(icon_name, Some(18), None).unwrap_or_default(),
        None => String::new(),
    };

    let label_html = match props.label {
        Some(lbl) => format!(r#"<span class="hf-btn__label">{}</span>"#, escape_html(lbl)),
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

    let class_str = escape_html(&classes.join(" "));
    let content = if props.dot {
        String::new()
    } else {
        escape_html(props.value.unwrap_or_default())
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
    let class_str = escape_html(&classes.join(" "));

    let mut inner = String::new();
    if let Some(t) = props.title {
        inner.push_str(&format!(r#"<div class="hf-card__title">{}</div>"#, escape_html(t)));
    }
    if let Some(st) = props.sub_title {
        inner.push_str(&format!(r#"<div class="hf-card__subtitle">{}</div>"#, escape_html(st)));
    }
    if let Some(c) = props.content {
        inner.push_str(&format!(r#"<div class="hf-card__content">{}</div>"#, escape_html(c)));
    }
    if let Some(f) = props.footer {
        inner.push_str(&format!(r#"<div class="hf-card__footer">{}</div>"#, escape_html(f)));
    }

    format!(r#"<div class="{}">{}</div>"#, class_str, inner)
}

#[derive(Debug, Clone, Default)]
pub struct TagProps<'a> {
    pub value: Option<&'a str>,
    pub severity: Severity,
    pub rounded: bool,
    pub class_name: Option<&'a str>,
}

pub fn render_tag(props: &TagProps) -> String {
    let mut classes = vec!["hf-tag", "rk-tag", props.severity.as_tag_class()];
    if props.rounded {
        classes.push("hf-tag--rounded");
    }
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    format!(
        r#"<span class="{}">{}</span>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.value.unwrap_or_default())
    )
}

#[derive(Debug, Clone, Default)]
pub struct ChipProps<'a> {
    pub label: Option<&'a str>,
    pub icon: Option<&'a str>,
    pub class_name: Option<&'a str>,
}

pub fn render_chip(props: &ChipProps) -> String {
    let mut classes = vec!["hf-chip", "rk-chip"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let icon_html = match props.icon {
        Some(name) => render_svg(name, Some(14), None).unwrap_or_default(),
        None => String::new(),
    };
    let label_html = match props.label {
        Some(lbl) => format!(
            r#"<span class="hf-chip__label rk-chip__label">{}</span>"#,
            escape_html(lbl)
        ),
        None => String::new(),
    };
    format!(
        r#"<span class="{}">{}{}</span>"#,
        escape_html(&classes.join(" ")),
        icon_html,
        label_html
    )
}

#[derive(Debug, Clone, Default)]
pub struct AvatarProps<'a> {
    pub label: Option<&'a str>,
    pub image: Option<&'a str>,
    pub size: Size,
    pub circle: bool,
    pub class_name: Option<&'a str>,
}

pub fn render_avatar(props: &AvatarProps) -> String {
    let shape_class = if props.circle {
        "hf-avatar--circle"
    } else {
        "hf-avatar--square"
    };
    let mut classes = vec!["hf-avatar", "rk-avatar", props.size.as_avatar_class(), shape_class];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let inner = match props.image {
        Some(src) => format!(
            r#"<img src="{}" alt="{}" />"#,
            escape_html(src),
            escape_html(props.label.unwrap_or_default())
        ),
        None => format!(r#"<span>{}</span>"#, escape_html(props.label.unwrap_or_default())),
    };
    format!(r#"<div class="{}">{}</div>"#, escape_html(&classes.join(" ")), inner)
}

pub fn render_divider(vertical: bool, class_name: Option<&str>) -> String {
    let orient = if vertical {
        "hf-divider--vertical"
    } else {
        "hf-divider--horizontal"
    };
    let mut classes = vec!["hf-divider", "rk-divider", orient];
    if let Some(extra) = class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let aria = if vertical { "vertical" } else { "horizontal" };
    format!(
        r#"<div class="{}" role="separator" aria-orientation="{}"></div>"#,
        classes.join(" "),
        aria
    )
}

pub fn render_skeleton(width: Option<&str>, height: Option<&str>, circle: bool) -> String {
    let mut classes = vec!["hf-skeleton", "rk-skeleton"];
    if circle {
        classes.push("hf-skeleton--circle");
    }
    let w = width.unwrap_or("100%");
    let h = height.unwrap_or("1rem");
    format!(
        r#"<div class="{}" style="width:{};height:{}" aria-hidden="true"></div>"#,
        classes.join(" "),
        w,
        h
    )
}

pub fn render_progress_bar(value: u8, show_value: bool) -> String {
    let clamped = value.min(100);
    let label = if show_value {
        format!(r#"<span class="hf-progressbar__label">{}%</span>"#, clamped)
    } else {
        String::new()
    };
    format!(
        r#"<div class="hf-progressbar rk-progressbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="{}"><div class="hf-progressbar__value" style="width:{}%">{}</div></div>"#,
        clamped, clamped, label
    )
}

pub fn render_progress_spinner(size: Option<u32>, label: Option<&str>) -> String {
    let px = size.unwrap_or(32);
    let aria = escape_html(label.unwrap_or("Loading"));
    format!(
        r#"<div class="hf-progressspinner hf-progress-spinner rk-progress-spinner" role="status" aria-label="{}" style="width:{}px;height:{}px"></div>"#,
        aria, px, px
    )
}

pub fn render_message(text: &str, severity: Severity) -> String {
    format!(
        r#"<div class="hf-message rk-message {}" role="alert"><div class="hf-message__text">{}</div></div>"#,
        severity.as_message_class(),
        escape_html(text)
    )
}

pub fn render_inline_message(text: &str, severity: Severity) -> String {
    format!(
        r#"<span class="hf-inline-message rk-inline-message hf-inline-message--{}" role="status"><span class="hf-inline-message__text">{}</span></span>"#,
        severity.as_name(),
        escape_html(text)
    )
}

pub fn render_input_text(
    value: Option<&str>,
    placeholder: Option<&str>,
    disabled: bool,
    invalid: bool,
) -> String {
    let mut classes = vec!["hf-input", "hf-inputtext", "rk-inputtext"];
    if invalid {
        classes.push("hf-input--invalid");
    }
    let val_attr = value
        .map(|v| format!(r#" value="{}""#, escape_html(v)))
        .unwrap_or_default();
    let ph_attr = placeholder
        .map(|p| format!(r#" placeholder="{}""#, escape_html(p)))
        .unwrap_or_default();
    let dis_attr = if disabled { " disabled" } else { "" };
    format!(
        r#"<input type="text" class="{}"{}{}{} />"#,
        classes.join(" "),
        val_attr,
        ph_attr,
        dis_attr
    )
}

pub fn render_stats_card(label: &str, value: &str, help: Option<&str>, highlight: bool) -> String {
    let mut classes = vec!["hf-stats-card", "rk-stats-card"];
    if highlight {
        classes.push("hf-stats-card--highlight rk-stats-card--highlight");
    }
    let help_html = help
        .map(|h| {
            format!(
                r#"<div class="hf-stats-card__help rk-stats-card__help">{}</div>"#,
                escape_html(h)
            )
        })
        .unwrap_or_default();
    format!(
        r#"<div class="{}"><div class="hf-stats-card__header rk-stats-card__header"><span class="hf-stats-card__label rk-stats-card__label">{}</span></div><div class="hf-stats-card__value rk-stats-card__value">{}</div>{}</div>"#,
        classes.join(" "),
        escape_html(label),
        escape_html(value),
        help_html
    )
}

pub fn render_panel(header: Option<&str>, content: &str) -> String {
    let header_html = header
        .map(|h| {
            format!(
                r#"<div class="hf-panel__header"><span class="hf-panel__title">{}</span></div>"#,
                escape_html(h)
            )
        })
        .unwrap_or_default();
    format!(
        r#"<div class="hf-panel rk-panel">{}<div class="hf-panel__content">{}</div></div>"#,
        header_html,
        escape_html(content)
    )
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_all_48_component_specs() {
        assert_eq!(COMPONENTS.len(), 48);
        for spec in COMPONENTS.iter() {
            assert!(spec.bem.starts_with("hf-"), "{} bem invalid", spec.name);
            assert!(spec.rk.starts_with("rk-"), "{} rk invalid", spec.name);
            let resolved = get_component_spec(spec.name).expect("spec must resolve");
            assert_eq!(resolved, spec);
            let html = render_component(spec.name, "div", None, &[], "ok")
                .expect("component must render");
            assert!(html.contains(spec.bem));
            assert!(html.contains(spec.rk));
        }
    }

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

    #[test]
    fn test_render_extended_primitives() {
        assert!(render_tag(&TagProps { value: Some("v1"), ..Default::default() }).contains("hf-tag rk-tag"));
        assert!(render_chip(&ChipProps { label: Some("Tag"), ..Default::default() }).contains("hf-chip rk-chip"));
        assert!(render_avatar(&AvatarProps { label: Some("RK"), circle: true, ..Default::default() }).contains("hf-avatar rk-avatar"));
        assert!(render_divider(false, None).contains("hf-divider rk-divider"));
        assert!(render_skeleton(None, None, false).contains("hf-skeleton rk-skeleton"));
        assert!(render_progress_bar(50, true).contains("hf-progressbar rk-progressbar"));
        assert!(render_progress_spinner(Some(24), None).contains("rk-progress-spinner"));
        assert!(render_message("Saved", Severity::Success).contains("hf-message rk-message"));
        assert!(render_inline_message("Note", Severity::Info).contains("hf-inline-message rk-inline-message"));
        assert!(render_input_text(Some("abc"), None, false, false).contains("hf-inputtext rk-inputtext"));
        assert!(render_stats_card("Nodes", "48", None, true).contains("hf-stats-card rk-stats-card"));
        assert!(render_panel(Some("Info"), "Body").contains("hf-panel rk-panel"));
    }

    #[test]
    fn test_html_escaping_prevents_xss() {
        let payload = r#"<script>alert("xss")</script>"#;
        let btn = render_button(&ButtonProps {
            label: Some(payload),
            id: Some(r#"x" onclick="evil"#),
            ..Default::default()
        });
        assert!(!btn.contains("<script>"));
        assert!(btn.contains("&lt;script&gt;"));
        assert!(!btn.contains(r#"onclick="evil""#));

        let input = render_input_text(Some(payload), Some(payload), false, false);
        assert!(!input.contains("<script>"));
        let msg = render_message(payload, Severity::Danger);
        assert!(!msg.contains("<script>"));
        let card = render_card(&CardProps {
            title: Some(payload),
            content: Some(payload),
            ..Default::default()
        });
        assert!(!card.contains("<script>"));
    }
}
