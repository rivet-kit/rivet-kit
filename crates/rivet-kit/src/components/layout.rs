//! Layout, overlay, and container component renderers.

use crate::escape::escape_html;

/// Properties for [`render_card`].
#[derive(Debug, Clone, Default)]
pub struct CardProps<'a> {
    /// Optional card heading.
    pub title: Option<&'a str>,
    /// Optional card sub-heading.
    pub sub_title: Option<&'a str>,
    /// Optional card body text.
    pub content: Option<&'a str>,
    /// Optional card footer text.
    pub footer: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Card` container (`hf-card rk-card`).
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
        inner.push_str(&format!(
            r#"<div class="hf-card__title">{}</div>"#,
            escape_html(t)
        ));
    }
    if let Some(st) = props.sub_title {
        inner.push_str(&format!(
            r#"<div class="hf-card__subtitle">{}</div>"#,
            escape_html(st)
        ));
    }
    if let Some(c) = props.content {
        inner.push_str(&format!(
            r#"<div class="hf-card__content">{}</div>"#,
            escape_html(c)
        ));
    }
    if let Some(f) = props.footer {
        inner.push_str(&format!(
            r#"<div class="hf-card__footer">{}</div>"#,
            escape_html(f)
        ));
    }

    format!(r#"<div class="{}">{}</div>"#, class_str, inner)
}

/// Renders a `Divider` separator (`hf-divider rk-divider`).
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
        escape_html(&classes.join(" ")),
        aria
    )
}

/// Renders a `Panel` container (`hf-panel rk-panel`).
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

/// Section item for [`render_accordion`].
#[derive(Debug, Clone, Default)]
pub struct AccordionItem<'a> {
    /// Section header label.
    pub header: &'a str,
    /// Section body content.
    pub content: &'a str,
    /// Whether this section is expanded.
    pub expanded: bool,
}

/// Properties for [`render_accordion`].
#[derive(Debug, Clone, Default)]
pub struct AccordionProps<'a> {
    /// Collapsible accordion sections.
    pub items: &'a [AccordionItem<'a>],
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an accessible `Accordion` (`hf-accordion rk-accordion`).
pub fn render_accordion(props: &AccordionProps) -> String {
    let mut classes = vec!["hf-accordion", "rk-accordion"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut sections = String::new();
    for item in props.items {
        let item_cls = if item.expanded {
            "hf-accordion__item hf-accordion-item--expanded"
        } else {
            "hf-accordion__item"
        };
        let hidden_attr = if item.expanded { "" } else { " hidden" };
        sections.push_str(&format!(
            r#"<div class="{}"><div class="hf-accordion__header"><button type="button" class="hf-accordion__trigger" aria-expanded="{}">{}</button></div><div class="hf-accordion__content"{}>{}</div></div>"#,
            item_cls,
            if item.expanded { "true" } else { "false" },
            escape_html(item.header),
            hidden_attr,
            escape_html(item.content)
        ));
    }
    format!(
        r#"<div class="{}">{}</div>"#,
        escape_html(&classes.join(" ")),
        sections
    )
}

/// Properties for [`render_dialog`].
#[derive(Debug, Clone, Default)]
pub struct DialogProps<'a> {
    /// Dialog title text.
    pub title: &'a str,
    /// Dialog body content text.
    pub content: &'a str,
    /// Optional footer text.
    pub footer: Option<&'a str>,
    /// Whether the dialog is currently visible (`open`).
    pub visible: bool,
    /// Whether to render a close button.
    pub closable: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an accessible modal `Dialog` (`hf-dialog rk-dialog`).
pub fn render_dialog(props: &DialogProps) -> String {
    let mut classes = vec!["hf-dialog", "rk-dialog"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let hidden_attr = if props.visible { "" } else { " hidden" };
    let close_html = if props.closable {
        r#"<button type="button" class="hf-dialog__close" aria-label="Close">&times;</button>"#
    } else {
        ""
    };
    let footer_html = props
        .footer
        .map(|f| format!(r#"<div class="hf-dialog__footer">{}</div>"#, escape_html(f)))
        .unwrap_or_default();
    format!(
        r#"<div class="{}" role="dialog" aria-modal="true" aria-label="{}"{}><div class="hf-dialog__panel"><div class="hf-dialog__header"><h2 class="hf-dialog__title">{}</h2>{}</div><div class="hf-dialog__content">{}</div>{}</div></div>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.title),
        hidden_attr,
        escape_html(props.title),
        close_html,
        escape_html(props.content),
        footer_html
    )
}

/// Edge placement for [`render_drawer`].
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum DrawerPosition {
    /// Anchored to the left viewport edge.
    Left,
    /// Anchored to the right viewport edge.
    #[default]
    Right,
    /// Anchored to the top viewport edge.
    Top,
    /// Anchored to the bottom viewport edge.
    Bottom,
}

impl DrawerPosition {
    /// Returns the `hf-drawer--*` placement modifier class.
    pub fn as_class(&self) -> &'static str {
        match self {
            Self::Left => "hf-drawer--left",
            Self::Right => "hf-drawer--right",
            Self::Top => "hf-drawer--top",
            Self::Bottom => "hf-drawer--bottom",
        }
    }
}

/// Properties for [`render_drawer`].
#[derive(Debug, Clone, Default)]
pub struct DrawerProps<'a> {
    /// Drawer heading text.
    pub title: &'a str,
    /// Drawer body content text.
    pub content: &'a str,
    /// Screen edge placement.
    pub position: DrawerPosition,
    /// Whether the drawer is currently visible.
    pub visible: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a slide-over `Drawer` panel (`hf-drawer rk-drawer`).
pub fn render_drawer(props: &DrawerProps) -> String {
    let mut classes = vec!["hf-drawer", "rk-drawer", props.position.as_class()];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let hidden_attr = if props.visible { "" } else { " hidden" };
    format!(
        r#"<div class="{}" role="dialog" aria-modal="true" aria-label="{}"{}><div class="hf-drawer__panel"><div class="hf-drawer__header"><h2 class="hf-drawer__title">{}</h2><button type="button" class="hf-drawer__close" aria-label="Close">&times;</button></div><div class="hf-drawer__content">{}</div></div></div>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.title),
        hidden_attr,
        escape_html(props.title),
        escape_html(props.content)
    )
}

/// Properties for [`render_fieldset`].
#[derive(Debug, Clone, Default)]
pub struct FieldsetProps<'a> {
    /// Legend text displayed in the fieldset border.
    pub legend: &'a str,
    /// Body content text.
    pub content: &'a str,
    /// Marks the fieldset as collapsible when `true`.
    pub toggleable: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a semantic `Fieldset` (`hf-fieldset rk-fieldset`).
pub fn render_fieldset(props: &FieldsetProps) -> String {
    let mut classes = vec!["hf-fieldset", "rk-fieldset"];
    if props.toggleable {
        classes.push("hf-fieldset--toggleable");
    }
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    format!(
        r#"<fieldset class="{}"><legend class="hf-fieldset__legend">{}</legend><div class="hf-fieldset__content">{}</div></fieldset>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.legend),
        escape_html(props.content)
    )
}

/// Properties for [`render_toolbar`].
#[derive(Debug, Clone, Default)]
pub struct ToolbarProps<'a> {
    /// Optional start-aligned text or label.
    pub start: Option<&'a str>,
    /// Optional center-aligned text or label.
    pub center: Option<&'a str>,
    /// Optional end-aligned text or label.
    pub end: Option<&'a str>,
    /// Optional accessible toolbar label.
    pub aria_label: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Toolbar` container (`hf-toolbar rk-toolbar`).
pub fn render_toolbar(props: &ToolbarProps) -> String {
    let mut classes = vec!["hf-toolbar", "rk-toolbar"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let aria = props
        .aria_label
        .map(|a| format!(r#" aria-label="{}""#, escape_html(a)))
        .unwrap_or_default();
    let start = format!(
        r#"<div class="hf-toolbar__start">{}</div>"#,
        escape_html(props.start.unwrap_or_default())
    );
    let center = props
        .center
        .map(|c| {
            format!(
                r#"<div class="hf-toolbar__center">{}</div>"#,
                escape_html(c)
            )
        })
        .unwrap_or_default();
    let end = format!(
        r#"<div class="hf-toolbar__end">{}</div>"#,
        escape_html(props.end.unwrap_or_default())
    );
    format!(
        r#"<div class="{}" role="toolbar"{}>{}{}{}</div>"#,
        escape_html(&classes.join(" ")),
        aria,
        start,
        center,
        end
    )
}
