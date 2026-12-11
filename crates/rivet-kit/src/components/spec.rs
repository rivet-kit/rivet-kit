//! Component catalog specifications, shared enums, and generic BEM renderers.

use crate::escape::escape_html;

/// Contract descriptor mapping a Rivet Kit component name to its dual BEM classes.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct ComponentSpec {
    /// PascalCase canonical component name (e.g. `"Button"`, `"DataTable"`).
    pub name: &'static str,
    /// Primary `hf-*` BEM root class name.
    pub bem: &'static str,
    /// Companion `rk-*` BEM root class name.
    pub rk: &'static str,
}

/// Complete catalog of all 48 Rivet Kit component contracts.
pub const COMPONENTS: [ComponentSpec; 48] = [
    ComponentSpec {
        name: "Accordion",
        bem: "hf-accordion",
        rk: "rk-accordion",
    },
    ComponentSpec {
        name: "AppFooter",
        bem: "hf-app-footer",
        rk: "rk-app-footer",
    },
    ComponentSpec {
        name: "AppNavbar",
        bem: "hf-navbar",
        rk: "rk-navbar",
    },
    ComponentSpec {
        name: "Avatar",
        bem: "hf-avatar",
        rk: "rk-avatar",
    },
    ComponentSpec {
        name: "Badge",
        bem: "hf-badge",
        rk: "rk-badge",
    },
    ComponentSpec {
        name: "Breadcrumb",
        bem: "hf-breadcrumb",
        rk: "rk-breadcrumb",
    },
    ComponentSpec {
        name: "Button",
        bem: "hf-btn",
        rk: "rk-btn",
    },
    ComponentSpec {
        name: "Card",
        bem: "hf-card",
        rk: "rk-card",
    },
    ComponentSpec {
        name: "Carousel",
        bem: "hf-carousel",
        rk: "rk-carousel",
    },
    ComponentSpec {
        name: "Checkbox",
        bem: "hf-checkbox",
        rk: "rk-checkbox",
    },
    ComponentSpec {
        name: "Chip",
        bem: "hf-chip",
        rk: "rk-chip",
    },
    ComponentSpec {
        name: "Column",
        bem: "hf-column",
        rk: "rk-column",
    },
    ComponentSpec {
        name: "DataTable",
        bem: "hf-datatable",
        rk: "rk-datatable",
    },
    ComponentSpec {
        name: "DataView",
        bem: "hf-dataview",
        rk: "rk-dataview",
    },
    ComponentSpec {
        name: "Dialog",
        bem: "hf-dialog",
        rk: "rk-dialog",
    },
    ComponentSpec {
        name: "Divider",
        bem: "hf-divider",
        rk: "rk-divider",
    },
    ComponentSpec {
        name: "Drawer",
        bem: "hf-drawer",
        rk: "rk-drawer",
    },
    ComponentSpec {
        name: "Fieldset",
        bem: "hf-fieldset",
        rk: "rk-fieldset",
    },
    ComponentSpec {
        name: "FloatLabel",
        bem: "hf-floatlabel",
        rk: "rk-floatlabel",
    },
    ComponentSpec {
        name: "HfIcon",
        bem: "hf-icon",
        rk: "rk-icon",
    },
    ComponentSpec {
        name: "Image",
        bem: "hf-image",
        rk: "rk-image",
    },
    ComponentSpec {
        name: "InlineMessage",
        bem: "hf-inline-message",
        rk: "rk-inline-message",
    },
    ComponentSpec {
        name: "InputNumber",
        bem: "hf-inputnumber",
        rk: "rk-inputnumber",
    },
    ComponentSpec {
        name: "InputText",
        bem: "hf-inputtext",
        rk: "rk-inputtext",
    },
    ComponentSpec {
        name: "Knob",
        bem: "hf-knob",
        rk: "rk-knob",
    },
    ComponentSpec {
        name: "Menu",
        bem: "hf-menu",
        rk: "rk-menu",
    },
    ComponentSpec {
        name: "Message",
        bem: "hf-message",
        rk: "rk-message",
    },
    ComponentSpec {
        name: "MultiSelect",
        bem: "hf-multiselect",
        rk: "rk-multiselect",
    },
    ComponentSpec {
        name: "Paginator",
        bem: "hf-paginator",
        rk: "rk-paginator",
    },
    ComponentSpec {
        name: "Panel",
        bem: "hf-panel",
        rk: "rk-panel",
    },
    ComponentSpec {
        name: "Password",
        bem: "hf-password",
        rk: "rk-password",
    },
    ComponentSpec {
        name: "PremiumBadge",
        bem: "hf-premium-badge",
        rk: "rk-premium-badge",
    },
    ComponentSpec {
        name: "ProgressBar",
        bem: "hf-progressbar",
        rk: "rk-progressbar",
    },
    ComponentSpec {
        name: "ProgressSpinner",
        bem: "hf-progress-spinner",
        rk: "rk-progress-spinner",
    },
    ComponentSpec {
        name: "RadioButton",
        bem: "hf-radiobutton",
        rk: "rk-radiobutton",
    },
    ComponentSpec {
        name: "Rating",
        bem: "hf-rating",
        rk: "rk-rating",
    },
    ComponentSpec {
        name: "Select",
        bem: "hf-select",
        rk: "rk-select",
    },
    ComponentSpec {
        name: "Skeleton",
        bem: "hf-skeleton",
        rk: "rk-skeleton",
    },
    ComponentSpec {
        name: "Slider",
        bem: "hf-slider",
        rk: "rk-slider",
    },
    ComponentSpec {
        name: "StatsCard",
        bem: "hf-stats-card",
        rk: "rk-stats-card",
    },
    ComponentSpec {
        name: "Steps",
        bem: "hf-steps",
        rk: "rk-steps",
    },
    ComponentSpec {
        name: "Tabs",
        bem: "hf-tabs",
        rk: "rk-tabs",
    },
    ComponentSpec {
        name: "Tag",
        bem: "hf-tag",
        rk: "rk-tag",
    },
    ComponentSpec {
        name: "Textarea",
        bem: "hf-textarea",
        rk: "rk-textarea",
    },
    ComponentSpec {
        name: "Timeline",
        bem: "hf-timeline",
        rk: "rk-timeline",
    },
    ComponentSpec {
        name: "Toast",
        bem: "hf-toast",
        rk: "rk-toast",
    },
    ComponentSpec {
        name: "ToggleSwitch",
        bem: "hf-toggleswitch",
        rk: "rk-toggleswitch",
    },
    ComponentSpec {
        name: "Toolbar",
        bem: "hf-toolbar",
        rk: "rk-toolbar",
    },
];

/// Looks up a [`ComponentSpec`] in [`COMPONENTS`] by its canonical name.
///
/// ```
/// let spec = rivet_kit::get_component_spec("Button").unwrap();
/// assert_eq!(spec.bem, "hf-btn");
/// assert_eq!(spec.rk, "rk-btn");
/// ```
pub fn get_component_spec(name: &str) -> Option<&'static ComponentSpec> {
    COMPONENTS.iter().find(|spec| spec.name == name)
}

/// Builds the dual `hf-* rk-*` CSS class string for a catalog component,
/// optionally appending extra whitespace-trimmed classes.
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

/// Renders a generic HTML element with a catalog component's dual BEM classes.
///
/// Escapes the element's `class` attribute and all attribute values. The
/// `inner_html` parameter is interpolated directly to allow composing child
/// Rivet Kit fragments.
pub fn render_component(
    name: &str,
    tag: &str,
    extra_class: Option<&str>,
    attrs: &[(&str, &str)],
    inner_html: &str,
) -> Option<String> {
    let classes = escape_html(&component_classes(name, extra_class)?);
    let safe_tag = if tag.is_empty() { "div" } else { tag };
    let mut attr_str = String::new();
    for (k, v) in attrs {
        if !k.is_empty() {
            attr_str.push_str(&format!(r#" {}="{}""#, escape_html(k), escape_html(v)));
        }
    }
    Some(format!(
        r#"<{} class="{}"{}>{}</{}>"#,
        safe_tag, classes, attr_str, inner_html, safe_tag
    ))
}

/// Renders an HTML wrapper directly from a [`ComponentSpec`].
///
/// Escapes `extra_class` and attribute values; `inner_html` is inserted as-is
/// for nested component markup.
pub fn render_component_spec(
    spec: &ComponentSpec,
    tag: &str,
    extra_class: Option<&str>,
    attrs: &[(&str, &str)],
    inner_html: &str,
) -> String {
    let mut classes = format!("{} {}", spec.bem, spec.rk);
    if let Some(ext) = extra_class {
        let trimmed = ext.trim();
        if !trimmed.is_empty() {
            classes.push(' ');
            classes.push_str(trimmed);
        }
    }
    let safe_tag = if tag.is_empty() { "div" } else { tag };
    let mut attr_str = String::new();
    for (k, v) in attrs {
        if !k.is_empty() {
            attr_str.push_str(&format!(r#" {}="{}""#, escape_html(k), escape_html(v)));
        }
    }
    format!(
        r#"<{} class="{}"{}>{}</{}>"#,
        safe_tag,
        escape_html(&classes),
        attr_str,
        inner_html,
        safe_tag
    )
}

/// Visual severity scale shared across buttons, badges, tags, messages, and toasts.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum Severity {
    /// Primary brand accent (forest green).
    #[default]
    Primary,
    /// Secondary neutral accent.
    Secondary,
    /// Positive / success state.
    Success,
    /// Informational state.
    Info,
    /// Warning / caution state.
    Warn,
    /// Error / destructive state.
    Danger,
    /// High-contrast surface inversion.
    Contrast,
}

impl Severity {
    /// Returns the lowercase canonical severity token name.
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

    /// Returns the `hf-btn--*` modifier class for this severity.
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

    /// Returns the `hf-badge--*` modifier class for this severity.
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

    /// Returns the `hf-tag--*` modifier class for this severity.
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

    /// Returns the `hf-message--*` modifier class for this severity.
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

    /// Returns the `hf-toast-item--*` modifier class for this severity.
    pub fn as_toast_class(&self) -> &'static str {
        match self {
            Self::Success => "hf-toast-item--success",
            Self::Warn => "hf-toast-item--warn",
            Self::Danger => "hf-toast-item--danger",
            _ => "hf-toast-item--info",
        }
    }
}

/// Standard three-step component size scale.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum Size {
    /// Compact size.
    Small,
    /// Default medium size.
    #[default]
    Medium,
    /// Spacious large size.
    Large,
}

impl Size {
    /// Returns the `hf-btn--*` size modifier class.
    pub fn as_btn_class(&self) -> &'static str {
        match self {
            Self::Small => "hf-btn--sm",
            Self::Medium => "hf-btn--md",
            Self::Large => "hf-btn--lg",
        }
    }

    /// Returns the `hf-badge--*` size modifier class.
    pub fn as_badge_class(&self) -> &'static str {
        match self {
            Self::Small => "hf-badge--small",
            Self::Medium => "hf-badge--medium",
            Self::Large => "hf-badge--large",
        }
    }

    /// Returns the `hf-avatar--*` size modifier class.
    pub fn as_avatar_class(&self) -> &'static str {
        match self {
            Self::Small => "hf-avatar--sm",
            Self::Medium => "hf-avatar--normal",
            Self::Large => "hf-avatar--large",
        }
    }
}
