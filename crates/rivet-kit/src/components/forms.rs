//! Form control and interactive input component renderers.

use crate::components::spec::{Severity, Size};
use crate::escape::escape_html;
use crate::icons::render_svg;

/// Visual presentation style for [`render_button`].
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum ButtonVariant {
    /// Filled solid background button.
    #[default]
    Solid,
    /// Transparent button with a visible border.
    Outlined,
    /// Borderless button with subtle hover surface.
    Ghost,
    /// Inline link-styled button.
    Link,
    /// Minimal text-only button.
    Text,
}

impl ButtonVariant {
    /// Returns the `hf-btn--*` BEM modifier class for this variant.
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

/// Properties for [`render_button`].
#[derive(Debug, Clone, Default)]
pub struct ButtonProps<'a> {
    /// Optional button label text.
    pub label: Option<&'a str>,
    /// Visual variant (solid, outlined, ghost, link, text).
    pub variant: ButtonVariant,
    /// Visual severity tone.
    pub severity: Severity,
    /// Button size scale.
    pub size: Size,
    /// Optional icon glyph name from [`crate::icons::ICONS`].
    pub icon: Option<&'a str>,
    /// Disables the button when `true`.
    pub disabled: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
    /// Optional HTML `id` attribute.
    pub id: Option<&'a str>,
}

/// Renders a `Button` component (`hf-btn rk-btn`).
///
/// ```
/// use rivet_kit::{render_button, ButtonProps, Severity};
///
/// let html = render_button(&ButtonProps {
///     label: Some("Save"),
///     severity: Severity::Primary,
///     ..Default::default()
/// });
/// assert!(html.contains("hf-btn rk-btn"));
/// assert!(html.contains("Save"));
/// ```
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

/// Renders an `InputText` control (`hf-inputtext rk-inputtext`).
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

/// Properties for [`render_input_number`].
#[derive(Debug, Clone, Default)]
pub struct InputNumberProps<'a> {
    /// Optional HTML `name` attribute.
    pub name: Option<&'a str>,
    /// Current numeric value.
    pub value: Option<f64>,
    /// Optional minimum allowed value.
    pub min: Option<f64>,
    /// Optional maximum allowed value.
    pub max: Option<f64>,
    /// Optional step increment.
    pub step: Option<f64>,
    /// Optional placeholder text.
    pub placeholder: Option<&'a str>,
    /// Disables the input when `true`.
    pub disabled: bool,
    /// Marks the input invalid when `true`.
    pub invalid: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an `InputNumber` control (`hf-inputnumber rk-inputnumber`).
pub fn render_input_number(props: &InputNumberProps) -> String {
    let mut classes = vec![
        "hf-input",
        "hf-input--number",
        "hf-inputnumber",
        "rk-inputnumber",
    ];
    if props.invalid {
        classes.push("hf-input--invalid");
    }
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut attrs = String::new();
    if let Some(name) = props.name {
        attrs.push_str(&format!(r#" name="{}""#, escape_html(name)));
    }
    if let Some(val) = props.value {
        attrs.push_str(&format!(r#" value="{}""#, val));
    }
    if let Some(min) = props.min {
        attrs.push_str(&format!(r#" min="{}""#, min));
    }
    if let Some(max) = props.max {
        attrs.push_str(&format!(r#" max="{}""#, max));
    }
    if let Some(step) = props.step {
        attrs.push_str(&format!(r#" step="{}""#, step));
    }
    if let Some(ph) = props.placeholder {
        attrs.push_str(&format!(r#" placeholder="{}""#, escape_html(ph)));
    }
    if props.invalid {
        attrs.push_str(r#" aria-invalid="true""#);
    }
    if props.disabled {
        attrs.push_str(" disabled");
    }
    format!(
        r#"<input type="number" class="{}"{} />"#,
        escape_html(&classes.join(" ")),
        attrs
    )
}

/// Properties for [`render_password`].
#[derive(Debug, Clone, Default)]
pub struct PasswordProps<'a> {
    /// Optional HTML `name` attribute.
    pub name: Option<&'a str>,
    /// Optional placeholder text.
    pub placeholder: Option<&'a str>,
    /// Whether to render a visibility toggle button.
    pub toggle_mask: bool,
    /// Disables the input when `true`.
    pub disabled: bool,
    /// Marks the input invalid when `true`.
    pub invalid: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Password` input wrapper (`hf-password rk-password`).
pub fn render_password(props: &PasswordProps) -> String {
    let mut wrapper_classes = vec!["hf-password", "rk-password"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            wrapper_classes.push(extra);
        }
    }
    let mut input_classes = vec!["hf-input", "hf-password__input"];
    if props.invalid {
        input_classes.push("hf-input--invalid");
    }
    let mut attrs = String::new();
    if let Some(name) = props.name {
        attrs.push_str(&format!(r#" name="{}""#, escape_html(name)));
    }
    if let Some(ph) = props.placeholder {
        attrs.push_str(&format!(r#" placeholder="{}""#, escape_html(ph)));
    }
    if props.invalid {
        attrs.push_str(r#" aria-invalid="true""#);
    }
    if props.disabled {
        attrs.push_str(" disabled");
    }
    let toggle = if props.toggle_mask {
        let icon = render_svg("eye", Some(16), None).unwrap_or_default();
        format!(
            r#"<button type="button" class="hf-password__toggle" aria-label="Toggle password visibility">{}</button>"#,
            icon
        )
    } else {
        String::new()
    };
    format!(
        r#"<div class="{}"><input type="password" class="{}"{} />{}</div>"#,
        escape_html(&wrapper_classes.join(" ")),
        input_classes.join(" "),
        attrs,
        toggle
    )
}

/// Properties for [`render_textarea`].
#[derive(Debug, Clone, Default)]
pub struct TextareaProps<'a> {
    /// Optional HTML `name` attribute.
    pub name: Option<&'a str>,
    /// Initial text content.
    pub value: Option<&'a str>,
    /// Optional placeholder text.
    pub placeholder: Option<&'a str>,
    /// Visible text rows (defaults to `4`).
    pub rows: Option<u32>,
    /// Disables the textarea when `true`.
    pub disabled: bool,
    /// Marks the textarea invalid when `true`.
    pub invalid: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Textarea` control (`hf-textarea rk-textarea`).
pub fn render_textarea(props: &TextareaProps) -> String {
    let mut classes = vec!["hf-input", "hf-textarea", "rk-textarea"];
    if props.invalid {
        classes.push("hf-input--invalid");
    }
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut attrs = format!(r#" rows="{}""#, props.rows.unwrap_or(4));
    if let Some(name) = props.name {
        attrs.push_str(&format!(r#" name="{}""#, escape_html(name)));
    }
    if let Some(ph) = props.placeholder {
        attrs.push_str(&format!(r#" placeholder="{}""#, escape_html(ph)));
    }
    if props.invalid {
        attrs.push_str(r#" aria-invalid="true""#);
    }
    if props.disabled {
        attrs.push_str(" disabled");
    }
    format!(
        r#"<textarea class="{}"{}>{}</textarea>"#,
        escape_html(&classes.join(" ")),
        attrs,
        escape_html(props.value.unwrap_or_default())
    )
}

/// Properties for [`render_checkbox`].
#[derive(Debug, Clone, Default)]
pub struct CheckboxProps<'a> {
    /// Optional HTML `name` attribute.
    pub name: Option<&'a str>,
    /// Optional visible label next to the checkbox.
    pub label: Option<&'a str>,
    /// Checked state.
    pub checked: bool,
    /// Disables the checkbox when `true`.
    pub disabled: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Checkbox` control (`hf-checkbox rk-checkbox`).
pub fn render_checkbox(props: &CheckboxProps) -> String {
    let mut classes = vec!["hf-checkbox", "rk-checkbox"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let name_attr = props
        .name
        .map(|n| format!(r#" name="{}""#, escape_html(n)))
        .unwrap_or_default();
    let checked_attr = if props.checked { " checked" } else { "" };
    let dis_attr = if props.disabled { " disabled" } else { "" };
    let label_html = props
        .label
        .map(|l| format!(r#"<span>{}</span>"#, escape_html(l)))
        .unwrap_or_default();
    format!(
        r#"<label class="{}"><input type="checkbox"{}{}{} />{}</label>"#,
        escape_html(&classes.join(" ")),
        name_attr,
        checked_attr,
        dis_attr,
        label_html
    )
}

/// Properties for [`render_radio_button`].
#[derive(Debug, Clone, Default)]
pub struct RadioButtonProps<'a> {
    /// Radio group `name` attribute.
    pub name: &'a str,
    /// Radio input `value` attribute.
    pub value: &'a str,
    /// Optional visible label next to the radio button.
    pub label: Option<&'a str>,
    /// Checked state.
    pub checked: bool,
    /// Disables the radio button when `true`.
    pub disabled: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `RadioButton` control (`hf-radiobutton rk-radiobutton`).
pub fn render_radio_button(props: &RadioButtonProps) -> String {
    let mut classes = vec!["hf-radio", "hf-radiobutton", "rk-radiobutton"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let checked_attr = if props.checked { " checked" } else { "" };
    let dis_attr = if props.disabled { " disabled" } else { "" };
    let label_html = props
        .label
        .map(|l| format!(r#"<span>{}</span>"#, escape_html(l)))
        .unwrap_or_default();
    format!(
        r#"<label class="{}"><input type="radio" name="{}" value="{}"{}{} />{}</label>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.name),
        escape_html(props.value),
        checked_attr,
        dis_attr,
        label_html
    )
}

/// Properties for [`render_toggle_switch`].
#[derive(Debug, Clone, Default)]
pub struct ToggleSwitchProps<'a> {
    /// Whether the switch is active (`aria-checked="true"`).
    pub checked: bool,
    /// Disables the switch when `true`.
    pub disabled: bool,
    /// Accessible label for screen readers.
    pub aria_label: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `ToggleSwitch` control (`hf-toggleswitch rk-toggleswitch`).
pub fn render_toggle_switch(props: &ToggleSwitchProps) -> String {
    let mut classes = vec!["hf-toggle-switch", "hf-toggleswitch", "rk-toggleswitch"];
    if props.checked {
        classes.push("hf-toggle-switch--active");
    }
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let aria_label = props
        .aria_label
        .map(|a| format!(r#" aria-label="{}""#, escape_html(a)))
        .unwrap_or_default();
    let dis_attr = if props.disabled { " disabled" } else { "" };
    format!(
        r#"<button type="button" role="switch" aria-checked="{}" class="{}"{}{}><span class="hf-toggle-switch__thumb"></span></button>"#,
        if props.checked { "true" } else { "false" },
        escape_html(&classes.join(" ")),
        aria_label,
        dis_attr
    )
}

/// Option entry for [`render_select`] and [`render_multi_select`].
#[derive(Debug, Clone, Default)]
pub struct SelectOption<'a> {
    /// Option value submitted with forms.
    pub value: &'a str,
    /// Human-readable option label.
    pub label: &'a str,
    /// Whether this option is selected.
    pub selected: bool,
    /// Whether this option is disabled.
    pub disabled: bool,
}

/// Properties for [`render_select`].
#[derive(Debug, Clone, Default)]
pub struct SelectProps<'a> {
    /// Optional HTML `name` attribute.
    pub name: Option<&'a str>,
    /// Optional placeholder option shown when nothing is selected.
    pub placeholder: Option<&'a str>,
    /// Slice of selectable options.
    pub options: &'a [SelectOption<'a>],
    /// Disables the select control when `true`.
    pub disabled: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Select` dropdown control (`hf-select rk-select`).
pub fn render_select(props: &SelectProps) -> String {
    let mut classes = vec!["hf-select", "rk-select"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let name_attr = props
        .name
        .map(|n| format!(r#" name="{}""#, escape_html(n)))
        .unwrap_or_default();
    let dis_attr = if props.disabled { " disabled" } else { "" };

    let mut opts = String::new();
    if let Some(ph) = props.placeholder {
        opts.push_str(&format!(
            r#"<option value="" disabled>{}</option>"#,
            escape_html(ph)
        ));
    }
    for opt in props.options {
        let sel = if opt.selected { " selected" } else { "" };
        let dis = if opt.disabled { " disabled" } else { "" };
        opts.push_str(&format!(
            r#"<option value="{}"{}{}>{}</option>"#,
            escape_html(opt.value),
            sel,
            dis,
            escape_html(opt.label)
        ));
    }
    format!(
        r#"<select class="{}"{}{}>{}</select>"#,
        escape_html(&classes.join(" ")),
        name_attr,
        dis_attr,
        opts
    )
}

/// Properties for [`render_multi_select`].
#[derive(Debug, Clone, Default)]
pub struct MultiSelectProps<'a> {
    /// Optional HTML `name` attribute.
    pub name: Option<&'a str>,
    /// Placeholder text displayed when no options are selected.
    pub placeholder: Option<&'a str>,
    /// Available options and their selection state.
    pub options: &'a [SelectOption<'a>],
    /// Disables the multi-select when `true`.
    pub disabled: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `MultiSelect` control (`hf-multiselect rk-multiselect`).
pub fn render_multi_select(props: &MultiSelectProps) -> String {
    let mut classes = vec!["hf-multiselect", "rk-multiselect"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let selected_labels: Vec<String> = props
        .options
        .iter()
        .filter(|o| o.selected)
        .map(|o| {
            format!(
                r#"<span class="hf-chip rk-chip"><span class="hf-chip__label">{}</span></span>"#,
                escape_html(o.label)
            )
        })
        .collect();
    let trigger_content = if selected_labels.is_empty() {
        format!(
            r#"<span class="hf-multiselect__label">{}</span>"#,
            escape_html(props.placeholder.unwrap_or("Select options"))
        )
    } else {
        format!(
            r#"<div class="hf-multiselect__chips">{}</div>"#,
            selected_labels.join("")
        )
    };
    let mut items_html = String::new();
    for opt in props.options {
        let item_cls = if opt.selected {
            "hf-multiselect__item hf-multiselect__item--selected"
        } else {
            "hf-multiselect__item"
        };
        items_html.push_str(&format!(
            r#"<li class="{}" role="option" aria-selected="{}" data-value="{}">{}</li>"#,
            item_cls,
            if opt.selected { "true" } else { "false" },
            escape_html(opt.value),
            escape_html(opt.label)
        ));
    }
    let name_attr = props
        .name
        .map(|n| format!(r#" data-name="{}""#, escape_html(n)))
        .unwrap_or_default();
    let dis_attr = if props.disabled { " disabled" } else { "" };
    format!(
        r#"<div class="{}"{}><button type="button" class="hf-multiselect__trigger" aria-haspopup="listbox" aria-expanded="false"{}>{}</button><ul class="hf-multiselect__items" role="listbox" aria-multiselectable="true">{}</ul></div>"#,
        escape_html(&classes.join(" ")),
        name_attr,
        dis_attr,
        trigger_content,
        items_html
    )
}

/// Properties for [`render_slider`].
#[derive(Debug, Clone)]
pub struct SliderProps<'a> {
    /// Current slider value (or lower bound when `range_end` is `Some`).
    pub value: f64,
    /// Optional upper bound for dual-thumb range mode (`--hf-slider-lo` / `--hf-slider-hi`).
    pub range_end: Option<f64>,
    /// Minimum slider value (defaults to `0.0`).
    pub min: f64,
    /// Maximum slider value (defaults to `100.0`).
    pub max: f64,
    /// Step increment (defaults to `1.0`).
    pub step: f64,
    /// Disables the slider when `true`.
    pub disabled: bool,
    /// Accessible label.
    pub aria_label: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

impl Default for SliderProps<'_> {
    fn default() -> Self {
        Self {
            value: 0.0,
            range_end: None,
            min: 0.0,
            max: 100.0,
            step: 1.0,
            disabled: false,
            aria_label: None,
            class_name: None,
        }
    }
}

/// Renders a single-thumb or dual-thumb range `Slider` (`hf-slider rk-slider`).
pub fn render_slider(props: &SliderProps) -> String {
    let mut classes = vec!["hf-slider__container", "hf-slider", "rk-slider"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let span = (props.max - props.min).max(f64::EPSILON);
    let dis_attr = if props.disabled { " disabled" } else { "" };
    let aria_attr = props
        .aria_label
        .map(|a| format!(r#" aria-label="{}""#, escape_html(a)))
        .unwrap_or_default();

    if let Some(hi) = props.range_end {
        let lo_pct = ((props.value - props.min) / span * 100.0).clamp(0.0, 100.0);
        let hi_pct = ((hi - props.min) / span * 100.0).clamp(0.0, 100.0);
        format!(
            r#"<div class="{}" style="--hf-slider-lo:{:.1}%;--hf-slider-hi:{:.1}%"><input type="range" class="hf-slider--range-lo" min="{}" max="{}" step="{}" value="{}"{}{} /><input type="range" class="hf-slider--range-hi" min="{}" max="{}" step="{}" value="{}"{}{} /></div>"#,
            escape_html(&classes.join(" ")),
            lo_pct,
            hi_pct,
            props.min,
            props.max,
            props.step,
            props.value,
            aria_attr,
            dis_attr,
            props.min,
            props.max,
            props.step,
            hi,
            aria_attr,
            dis_attr
        )
    } else {
        let pct = ((props.value - props.min) / span * 100.0).clamp(0.0, 100.0);
        format!(
            r#"<div class="{}" style="--hf-slider-hi:{:.1}%"><input type="range" class="hf-slider__range" min="{}" max="{}" step="{}" value="{}"{}{} /></div>"#,
            escape_html(&classes.join(" ")),
            pct,
            props.min,
            props.max,
            props.step,
            props.value,
            aria_attr,
            dis_attr
        )
    }
}

/// Properties for [`render_rating`].
#[derive(Debug, Clone)]
pub struct RatingProps<'a> {
    /// Current rating value (number of active stars).
    pub value: u32,
    /// Total number of stars (defaults to `5`).
    pub stars: u32,
    /// Renders read-only stars when `true`.
    pub readonly: bool,
    /// Accessible label.
    pub aria_label: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

impl Default for RatingProps<'_> {
    fn default() -> Self {
        Self {
            value: 0,
            stars: 5,
            readonly: false,
            aria_label: None,
            class_name: None,
        }
    }
}

/// Renders a `Rating` star selector (`hf-rating rk-rating`).
pub fn render_rating(props: &RatingProps) -> String {
    let mut classes = vec!["hf-rating", "rk-rating"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let total = props.stars.max(1);
    let aria = escape_html(props.aria_label.unwrap_or("Rating"));
    let mut items = String::new();
    for idx in 1..=total {
        let active = idx <= props.value;
        let mut item_cls = vec!["hf-rating__item"];
        if active {
            item_cls.push("hf-rating__item--active");
        }
        if props.readonly {
            item_cls.push("hf-rating__item--readonly");
        }
        let star_cls = if active {
            "hf-rating__star hf-rating__star--active"
        } else {
            "hf-rating__star"
        };
        items.push_str(&format!(
            r#"<span class="{}" aria-hidden="true"><span class="{}">&#9733;</span></span>"#,
            item_cls.join(" "),
            star_cls
        ));
    }
    format!(
        r#"<div class="{}" role="img" aria-label="{}: {} of {}">{}</div>"#,
        escape_html(&classes.join(" ")),
        aria,
        props.value.min(total),
        total,
        items
    )
}

/// Properties for [`render_knob`].
#[derive(Debug, Clone)]
pub struct KnobProps<'a> {
    /// Current numeric value.
    pub value: f64,
    /// Minimum numeric value (defaults to `0.0`).
    pub min: f64,
    /// Maximum numeric value (defaults to `100.0`).
    pub max: f64,
    /// Diameter in pixels (defaults to `100`).
    pub size: u32,
    /// Optional value display template suffix (e.g. `"%"`).
    pub suffix: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

impl Default for KnobProps<'_> {
    fn default() -> Self {
        Self {
            value: 0.0,
            min: 0.0,
            max: 100.0,
            size: 100,
            suffix: None,
            class_name: None,
        }
    }
}

/// Renders a radial `Knob` gauge (`hf-knob rk-knob`).
pub fn render_knob(props: &KnobProps) -> String {
    let mut classes = vec!["hf-knob", "rk-knob"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let size = if props.size == 0 { 100 } else { props.size };
    let span = (props.max - props.min).max(f64::EPSILON);
    let ratio = ((props.value - props.min) / span).clamp(0.0, 1.0);
    let radius = 40.0_f64;
    let circumference = 2.0 * std::f64::consts::PI * radius;
    let dash_offset = circumference * (1.0 - ratio);
    let suffix = escape_html(props.suffix.unwrap_or_default());
    format!(
        r#"<div class="{}" role="slider" aria-valuemin="{}" aria-valuemax="{}" aria-valuenow="{}"><svg class="hf-knob__svg" width="{}" height="{}" viewBox="0 0 100 100"><circle class="hf-knob__track" cx="50" cy="50" r="40" fill="none" stroke-width="8" /><circle class="hf-knob__progress" cx="50" cy="50" r="40" fill="none" stroke-width="8" stroke-dasharray="{:.2}" stroke-dashoffset="{:.2}" /><text class="hf-knob__value" x="50" y="54" text-anchor="middle">{}{}</text></svg></div>"#,
        escape_html(&classes.join(" ")),
        props.min,
        props.max,
        props.value,
        size,
        size,
        circumference,
        dash_offset,
        props.value,
        suffix
    )
}

/// Properties for [`render_float_label`].
#[derive(Debug, Clone, Default)]
pub struct FloatLabelProps<'a> {
    /// HTML `id` of the associated input element.
    pub input_id: &'a str,
    /// Floating label text.
    pub label: &'a str,
    /// Pre-rendered input control HTML placed inside the float label wrapper.
    pub input_html: &'a str,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `FloatLabel` container (`hf-floatlabel rk-floatlabel`).
pub fn render_float_label(props: &FloatLabelProps) -> String {
    let mut classes = vec!["hf-floatlabel", "rk-floatlabel"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    format!(
        r#"<span class="{}">{}<label for="{}">{}</label></span>"#,
        escape_html(&classes.join(" ")),
        props.input_html,
        escape_html(props.input_id),
        escape_html(props.label)
    )
}
