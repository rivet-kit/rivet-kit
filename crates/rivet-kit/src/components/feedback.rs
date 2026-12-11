//! Feedback and status indicator component renderers.

use crate::components::spec::{Severity, Size};
use crate::escape::escape_html;

/// Properties for [`render_badge`].
#[derive(Debug, Clone, Default)]
pub struct BadgeProps<'a> {
    /// Text or numeric content displayed inside the badge.
    pub value: Option<&'a str>,
    /// Visual severity tone.
    pub severity: Severity,
    /// Badge size scale.
    pub size: Size,
    /// Renders a compact dot indicator without text when `true`.
    pub dot: bool,
    /// Applies full pill rounding when `true`.
    pub pill: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Badge` component (`hf-badge rk-badge`).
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

/// Properties for [`render_tag`].
#[derive(Debug, Clone, Default)]
pub struct TagProps<'a> {
    /// Text label displayed inside the tag.
    pub value: Option<&'a str>,
    /// Visual severity tone.
    pub severity: Severity,
    /// Applies pill-rounded corners when `true`.
    pub rounded: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Tag` component (`hf-tag rk-tag`).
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

/// Renders a `Skeleton` loading placeholder (`hf-skeleton rk-skeleton`).
pub fn render_skeleton(width: Option<&str>, height: Option<&str>, circle: bool) -> String {
    let mut classes = vec!["hf-skeleton", "rk-skeleton"];
    if circle {
        classes.push("hf-skeleton--circle");
    }
    let w = escape_html(width.unwrap_or("100%"));
    let h = escape_html(height.unwrap_or("1rem"));
    format!(
        r#"<div class="{}" style="width:{};height:{}" aria-hidden="true"></div>"#,
        classes.join(" "),
        w,
        h
    )
}

/// Renders a `ProgressBar` component (`hf-progressbar rk-progressbar`).
///
/// Values greater than `100` are clamped to `100`.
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

/// Renders a `ProgressSpinner` component (`hf-progress-spinner rk-progress-spinner`).
pub fn render_progress_spinner(size: Option<u32>, label: Option<&str>) -> String {
    let px = size.unwrap_or(32);
    let aria = escape_html(label.unwrap_or("Loading"));
    format!(
        r#"<div class="hf-progressspinner hf-progress-spinner rk-progress-spinner" role="status" aria-label="{}" style="width:{}px;height:{}px"></div>"#,
        aria, px, px
    )
}

/// Renders a block `Message` alert (`hf-message rk-message`).
pub fn render_message(text: &str, severity: Severity) -> String {
    format!(
        r#"<div class="hf-message rk-message {}" role="alert"><div class="hf-message__text">{}</div></div>"#,
        severity.as_message_class(),
        escape_html(text)
    )
}

/// Renders an `InlineMessage` status indicator (`hf-inline-message rk-inline-message`).
pub fn render_inline_message(text: &str, severity: Severity) -> String {
    format!(
        r#"<span class="hf-inline-message rk-inline-message hf-inline-message--{}" role="status"><span class="hf-inline-message__text">{}</span></span>"#,
        severity.as_name(),
        escape_html(text)
    )
}

/// Properties for [`render_toast`].
#[derive(Debug, Clone, Default)]
pub struct ToastProps<'a> {
    /// Summary heading shown at the top of the toast notification.
    pub summary: &'a str,
    /// Optional detailed message body.
    pub detail: Option<&'a str>,
    /// Visual severity tone.
    pub severity: Severity,
    /// Whether to render a dismiss button.
    pub closable: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Toast` notification (`hf-toast rk-toast`).
pub fn render_toast(props: &ToastProps) -> String {
    let mut classes = vec![
        "hf-toast",
        "rk-toast",
        "hf-toast-item",
        props.severity.as_toast_class(),
    ];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let detail_html = props
        .detail
        .filter(|d| !d.is_empty())
        .map(|d| format!(r#"<div class="hf-toast-detail">{}</div>"#, escape_html(d)))
        .unwrap_or_default();
    let close_html = if props.closable {
        r#"<button type="button" class="hf-toast-close" aria-label="Close">&times;</button>"#
    } else {
        ""
    };
    format!(
        r#"<div class="{}" role="status" aria-live="polite"><div class="hf-toast-content"><div class="hf-toast-title">{}</div>{}</div>{}</div>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.summary),
        detail_html,
        close_html
    )
}
