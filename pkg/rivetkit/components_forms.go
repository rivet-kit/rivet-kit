package rivetkit

import (
	"fmt"
	"html"
	"html/template"
	"math"
	"strings"
)

// ButtonVariant controls the visual presentation of RenderButton.
type ButtonVariant string

// Supported ButtonVariant values.
const (
	VariantSolid    ButtonVariant = "solid"
	VariantOutlined ButtonVariant = "outlined"
	VariantGhost    ButtonVariant = "ghost"
	VariantLink     ButtonVariant = "link"
	VariantText     ButtonVariant = "text"
)

// Class returns the hf-btn--* BEM modifier class for the button variant.
func (v ButtonVariant) Class() string {
	switch v {
	case VariantOutlined:
		return "hf-btn--outlined"
	case VariantGhost:
		return "hf-btn--ghost"
	case VariantLink:
		return "hf-btn--link"
	case VariantText:
		return "hf-btn--text"
	default:
		return "hf-btn--solid"
	}
}

// ButtonProps configures RenderButton.
type ButtonProps struct {
	Label     string
	Variant   ButtonVariant
	Severity  Severity
	Size      Size
	Icon      string
	Disabled  bool
	ClassName string
	ID        string
}

// RenderButton renders a Button component (hf-btn rk-btn).
func RenderButton(p ButtonProps) template.HTML {
	classes := []string{"hf-btn", "rk-btn", p.Variant.Class(), p.Severity.BtnClass(), p.Size.BtnClass()}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}

	classAttr := html.EscapeString(strings.Join(classes, " "))
	idAttr := ""
	if p.ID != "" {
		idAttr = fmt.Sprintf(` id="%s"`, html.EscapeString(p.ID))
	}
	disabledAttr := ""
	if p.Disabled {
		disabledAttr = " disabled"
	}

	iconHTML := ""
	if p.Icon != "" {
		iconHTML = string(RenderSVG(p.Icon, 18, ""))
	}

	labelHTML := ""
	if p.Label != "" {
		labelHTML = fmt.Sprintf(`<span class="hf-btn__label">%s</span>`, html.EscapeString(p.Label))
	}

	raw := fmt.Sprintf(`<button type="button" class="%s"%s%s>%s%s</button>`, classAttr, idAttr, disabledAttr, iconHTML, labelHTML)
	return template.HTML(raw)
}

// RenderInputText renders an InputText control (hf-inputtext rk-inputtext).
func RenderInputText(value string, placeholder string, disabled bool, invalid bool) template.HTML {
	classes := []string{"hf-input", "hf-inputtext", "rk-inputtext"}
	if invalid {
		classes = append(classes, "hf-input--invalid")
	}
	valAttr := ""
	if value != "" {
		valAttr = fmt.Sprintf(` value="%s"`, html.EscapeString(value))
	}
	phAttr := ""
	if placeholder != "" {
		phAttr = fmt.Sprintf(` placeholder="%s"`, html.EscapeString(placeholder))
	}
	disAttr := ""
	if disabled {
		disAttr = " disabled"
	}
	return template.HTML(fmt.Sprintf(`<input type="text" class="%s"%s%s%s />`, strings.Join(classes, " "), valAttr, phAttr, disAttr))
}

// InputNumberProps configures RenderInputNumber.
type InputNumberProps struct {
	Name        string
	Value       *float64
	Min         *float64
	Max         *float64
	Step        *float64
	Placeholder string
	Disabled    bool
	Invalid     bool
	ClassName   string
}

// RenderInputNumber renders an InputNumber control (hf-inputnumber rk-inputnumber).
func RenderInputNumber(p InputNumberProps) template.HTML {
	classes := []string{"hf-input", "hf-input--number", "hf-inputnumber", "rk-inputnumber"}
	if p.Invalid {
		classes = append(classes, "hf-input--invalid")
	}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var attrs strings.Builder
	if p.Name != "" {
		attrs.WriteString(fmt.Sprintf(` name="%s"`, html.EscapeString(p.Name)))
	}
	if p.Value != nil {
		attrs.WriteString(fmt.Sprintf(` value="%g"`, *p.Value))
	}
	if p.Min != nil {
		attrs.WriteString(fmt.Sprintf(` min="%g"`, *p.Min))
	}
	if p.Max != nil {
		attrs.WriteString(fmt.Sprintf(` max="%g"`, *p.Max))
	}
	if p.Step != nil {
		attrs.WriteString(fmt.Sprintf(` step="%g"`, *p.Step))
	}
	if p.Placeholder != "" {
		attrs.WriteString(fmt.Sprintf(` placeholder="%s"`, html.EscapeString(p.Placeholder)))
	}
	if p.Invalid {
		attrs.WriteString(` aria-invalid="true"`)
	}
	if p.Disabled {
		attrs.WriteString(" disabled")
	}
	return template.HTML(fmt.Sprintf(`<input type="number" class="%s"%s />`, html.EscapeString(strings.Join(classes, " ")), attrs.String()))
}

// PasswordProps configures RenderPassword.
type PasswordProps struct {
	Name        string
	Placeholder string
	ToggleMask  bool
	Disabled    bool
	Invalid     bool
	ClassName   string
}

// RenderPassword renders a Password input wrapper (hf-password rk-password).
func RenderPassword(p PasswordProps) template.HTML {
	wrapClasses := []string{"hf-password", "rk-password"}
	if p.ClassName != "" {
		wrapClasses = append(wrapClasses, p.ClassName)
	}
	inputClasses := []string{"hf-input", "hf-password__input"}
	if p.Invalid {
		inputClasses = append(inputClasses, "hf-input--invalid")
	}
	var attrs strings.Builder
	if p.Name != "" {
		attrs.WriteString(fmt.Sprintf(` name="%s"`, html.EscapeString(p.Name)))
	}
	if p.Placeholder != "" {
		attrs.WriteString(fmt.Sprintf(` placeholder="%s"`, html.EscapeString(p.Placeholder)))
	}
	if p.Invalid {
		attrs.WriteString(` aria-invalid="true"`)
	}
	if p.Disabled {
		attrs.WriteString(" disabled")
	}
	toggleHTML := ""
	if p.ToggleMask {
		toggleHTML = fmt.Sprintf(`<button type="button" class="hf-password__toggle" aria-label="Toggle password visibility">%s</button>`, string(RenderSVG("eye", 16, "")))
	}
	return template.HTML(fmt.Sprintf(`<div class="%s"><input type="password" class="%s"%s />%s</div>`, html.EscapeString(strings.Join(wrapClasses, " ")), strings.Join(inputClasses, " "), attrs.String(), toggleHTML))
}

// TextareaProps configures RenderTextarea.
type TextareaProps struct {
	Name        string
	Value       string
	Placeholder string
	Rows        int
	Disabled    bool
	Invalid     bool
	ClassName   string
}

// RenderTextarea renders a Textarea control (hf-textarea rk-textarea).
func RenderTextarea(p TextareaProps) template.HTML {
	classes := []string{"hf-input", "hf-textarea", "rk-textarea"}
	if p.Invalid {
		classes = append(classes, "hf-input--invalid")
	}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	rows := p.Rows
	if rows <= 0 {
		rows = 4
	}
	var attrs strings.Builder
	attrs.WriteString(fmt.Sprintf(` rows="%d"`, rows))
	if p.Name != "" {
		attrs.WriteString(fmt.Sprintf(` name="%s"`, html.EscapeString(p.Name)))
	}
	if p.Placeholder != "" {
		attrs.WriteString(fmt.Sprintf(` placeholder="%s"`, html.EscapeString(p.Placeholder)))
	}
	if p.Invalid {
		attrs.WriteString(` aria-invalid="true"`)
	}
	if p.Disabled {
		attrs.WriteString(" disabled")
	}
	return template.HTML(fmt.Sprintf(`<textarea class="%s"%s>%s</textarea>`, html.EscapeString(strings.Join(classes, " ")), attrs.String(), html.EscapeString(p.Value)))
}

// CheckboxProps configures RenderCheckbox.
type CheckboxProps struct {
	Name      string
	Label     string
	Checked   bool
	Disabled  bool
	ClassName string
}

// RenderCheckbox renders a Checkbox control (hf-checkbox rk-checkbox).
func RenderCheckbox(p CheckboxProps) template.HTML {
	classes := []string{"hf-checkbox", "rk-checkbox"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	nameAttr := ""
	if p.Name != "" {
		nameAttr = fmt.Sprintf(` name="%s"`, html.EscapeString(p.Name))
	}
	checkedAttr := ""
	if p.Checked {
		checkedAttr = " checked"
	}
	disAttr := ""
	if p.Disabled {
		disAttr = " disabled"
	}
	labelHTML := ""
	if p.Label != "" {
		labelHTML = fmt.Sprintf(`<span>%s</span>`, html.EscapeString(p.Label))
	}
	return template.HTML(fmt.Sprintf(`<label class="%s"><input type="checkbox"%s%s%s />%s</label>`, html.EscapeString(strings.Join(classes, " ")), nameAttr, checkedAttr, disAttr, labelHTML))
}

// RadioButtonProps configures RenderRadioButton.
type RadioButtonProps struct {
	Name      string
	Value     string
	Label     string
	Checked   bool
	Disabled  bool
	ClassName string
}

// RenderRadioButton renders a RadioButton control (hf-radiobutton rk-radiobutton).
func RenderRadioButton(p RadioButtonProps) template.HTML {
	classes := []string{"hf-radio", "hf-radiobutton", "rk-radiobutton"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	checkedAttr := ""
	if p.Checked {
		checkedAttr = " checked"
	}
	disAttr := ""
	if p.Disabled {
		disAttr = " disabled"
	}
	labelHTML := ""
	if p.Label != "" {
		labelHTML = fmt.Sprintf(`<span>%s</span>`, html.EscapeString(p.Label))
	}
	return template.HTML(fmt.Sprintf(`<label class="%s"><input type="radio" name="%s" value="%s"%s%s />%s</label>`, html.EscapeString(strings.Join(classes, " ")), html.EscapeString(p.Name), html.EscapeString(p.Value), checkedAttr, disAttr, labelHTML))
}

// ToggleSwitchProps configures RenderToggleSwitch.
type ToggleSwitchProps struct {
	Checked   bool
	Disabled  bool
	AriaLabel string
	ClassName string
}

// RenderToggleSwitch renders a ToggleSwitch control (hf-toggleswitch rk-toggleswitch).
func RenderToggleSwitch(p ToggleSwitchProps) template.HTML {
	classes := []string{"hf-toggle-switch", "hf-toggleswitch", "rk-toggleswitch"}
	ariaChecked := "false"
	if p.Checked {
		classes = append(classes, "hf-toggle-switch--active")
		ariaChecked = "true"
	}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	ariaAttr := ""
	if p.AriaLabel != "" {
		ariaAttr = fmt.Sprintf(` aria-label="%s"`, html.EscapeString(p.AriaLabel))
	}
	disAttr := ""
	if p.Disabled {
		disAttr = " disabled"
	}
	return template.HTML(fmt.Sprintf(`<button type="button" role="switch" aria-checked="%s" class="%s"%s%s><span class="hf-toggle-switch__thumb"></span></button>`, ariaChecked, html.EscapeString(strings.Join(classes, " ")), ariaAttr, disAttr))
}

// SelectOption represents an option in RenderSelect or RenderMultiSelect.
type SelectOption struct {
	Value    string
	Label    string
	Selected bool
	Disabled bool
}

// SelectProps configures RenderSelect.
type SelectProps struct {
	Name        string
	Placeholder string
	Options     []SelectOption
	Disabled    bool
	ClassName   string
}

// RenderSelect renders a Select dropdown control (hf-select rk-select).
func RenderSelect(p SelectProps) template.HTML {
	classes := []string{"hf-select", "rk-select"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	nameAttr := ""
	if p.Name != "" {
		nameAttr = fmt.Sprintf(` name="%s"`, html.EscapeString(p.Name))
	}
	disAttr := ""
	if p.Disabled {
		disAttr = " disabled"
	}
	var opts strings.Builder
	if p.Placeholder != "" {
		opts.WriteString(fmt.Sprintf(`<option value="" disabled>%s</option>`, html.EscapeString(p.Placeholder)))
	}
	for _, opt := range p.Options {
		sel := ""
		if opt.Selected {
			sel = " selected"
		}
		dis := ""
		if opt.Disabled {
			dis = " disabled"
		}
		opts.WriteString(fmt.Sprintf(`<option value="%s"%s%s>%s</option>`, html.EscapeString(opt.Value), sel, dis, html.EscapeString(opt.Label)))
	}
	return template.HTML(fmt.Sprintf(`<select class="%s"%s%s>%s</select>`, html.EscapeString(strings.Join(classes, " ")), nameAttr, disAttr, opts.String()))
}

// MultiSelectProps configures RenderMultiSelect.
type MultiSelectProps struct {
	Name        string
	Placeholder string
	Options     []SelectOption
	Disabled    bool
	ClassName   string
}

// RenderMultiSelect renders a MultiSelect control (hf-multiselect rk-multiselect).
func RenderMultiSelect(p MultiSelectProps) template.HTML {
	classes := []string{"hf-multiselect", "rk-multiselect"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var chips strings.Builder
	var items strings.Builder
	selectedCount := 0
	for _, opt := range p.Options {
		itemCls := "hf-multiselect__item"
		ariaSel := "false"
		if opt.Selected {
			selectedCount++
			itemCls = "hf-multiselect__item hf-multiselect__item--selected"
			ariaSel = "true"
			chips.WriteString(fmt.Sprintf(`<span class="hf-chip rk-chip"><span class="hf-chip__label">%s</span></span>`, html.EscapeString(opt.Label)))
		}
		items.WriteString(fmt.Sprintf(`<li class="%s" role="option" aria-selected="%s" data-value="%s">%s</li>`, itemCls, ariaSel, html.EscapeString(opt.Value), html.EscapeString(opt.Label)))
	}
	triggerContent := ""
	if selectedCount == 0 {
		ph := p.Placeholder
		if ph == "" {
			ph = "Select options"
		}
		triggerContent = fmt.Sprintf(`<span class="hf-multiselect__label">%s</span>`, html.EscapeString(ph))
	} else {
		triggerContent = fmt.Sprintf(`<div class="hf-multiselect__chips">%s</div>`, chips.String())
	}
	nameAttr := ""
	if p.Name != "" {
		nameAttr = fmt.Sprintf(` data-name="%s"`, html.EscapeString(p.Name))
	}
	disAttr := ""
	if p.Disabled {
		disAttr = " disabled"
	}
	return template.HTML(fmt.Sprintf(
		`<div class="%s"%s><button type="button" class="hf-multiselect__trigger" aria-haspopup="listbox" aria-expanded="false"%s>%s</button><ul class="hf-multiselect__items" role="listbox" aria-multiselectable="true">%s</ul></div>`,
		html.EscapeString(strings.Join(classes, " ")),
		nameAttr,
		disAttr,
		triggerContent,
		items.String(),
	))
}

// SliderProps configures RenderSlider. Set RangeEnd to enable dual-thumb range mode.
type SliderProps struct {
	Value     float64
	RangeEnd  *float64
	Min       float64
	Max       float64
	Step      float64
	Disabled  bool
	AriaLabel string
	ClassName string
}

func clampPercent(v float64) float64 {
	if v < 0 {
		return 0
	}
	if v > 100 {
		return 100
	}
	return v
}

// RenderSlider renders a single-thumb or dual-thumb range Slider (hf-slider rk-slider).
func RenderSlider(p SliderProps) template.HTML {
	classes := []string{"hf-slider__container", "hf-slider", "rk-slider"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	maxVal := p.Max
	if maxVal <= p.Min {
		maxVal = p.Min + 100
	}
	step := p.Step
	if step <= 0 {
		step = 1
	}
	span := maxVal - p.Min
	ariaAttr := ""
	if p.AriaLabel != "" {
		ariaAttr = fmt.Sprintf(` aria-label="%s"`, html.EscapeString(p.AriaLabel))
	}
	disAttr := ""
	if p.Disabled {
		disAttr = " disabled"
	}
	if p.RangeEnd != nil {
		loPct := clampPercent((p.Value - p.Min) / span * 100)
		hiPct := clampPercent((*p.RangeEnd - p.Min) / span * 100)
		return template.HTML(fmt.Sprintf(
			`<div class="%s" style="--hf-slider-lo:%.1f%%;--hf-slider-hi:%.1f%%"><input type="range" class="hf-slider--range-lo" min="%g" max="%g" step="%g" value="%g"%s%s /><input type="range" class="hf-slider--range-hi" min="%g" max="%g" step="%g" value="%g"%s%s /></div>`,
			html.EscapeString(strings.Join(classes, " ")),
			loPct, hiPct,
			p.Min, maxVal, step, p.Value, ariaAttr, disAttr,
			p.Min, maxVal, step, *p.RangeEnd, ariaAttr, disAttr,
		))
	}
	pct := clampPercent((p.Value - p.Min) / span * 100)
	return template.HTML(fmt.Sprintf(
		`<div class="%s" style="--hf-slider-hi:%.1f%%"><input type="range" class="hf-slider__range" min="%g" max="%g" step="%g" value="%g"%s%s /></div>`,
		html.EscapeString(strings.Join(classes, " ")),
		pct,
		p.Min, maxVal, step, p.Value, ariaAttr, disAttr,
	))
}

// RatingProps configures RenderRating.
type RatingProps struct {
	Value     int
	Stars     int
	Readonly  bool
	AriaLabel string
	ClassName string
}

// RenderRating renders a Rating star indicator (hf-rating rk-rating).
func RenderRating(p RatingProps) template.HTML {
	classes := []string{"hf-rating", "rk-rating"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	total := p.Stars
	if total <= 0 {
		total = 5
	}
	val := p.Value
	if val < 0 {
		val = 0
	} else if val > total {
		val = total
	}
	aria := p.AriaLabel
	if aria == "" {
		aria = "Rating"
	}
	var items strings.Builder
	for i := 1; i <= total; i++ {
		active := i <= val
		itemCls := []string{"hf-rating__item"}
		starCls := "hf-rating__star"
		if active {
			itemCls = append(itemCls, "hf-rating__item--active")
			starCls = "hf-rating__star hf-rating__star--active"
		}
		if p.Readonly {
			itemCls = append(itemCls, "hf-rating__item--readonly")
		}
		items.WriteString(fmt.Sprintf(`<span class="%s" aria-hidden="true"><span class="%s">&#9733;</span></span>`, strings.Join(itemCls, " "), starCls))
	}
	return template.HTML(fmt.Sprintf(`<div class="%s" role="img" aria-label="%s: %d of %d">%s</div>`, html.EscapeString(strings.Join(classes, " ")), html.EscapeString(aria), val, total, items.String()))
}

// KnobProps configures RenderKnob.
type KnobProps struct {
	Value     float64
	Min       float64
	Max       float64
	Size      int
	Suffix    string
	ClassName string
}

// RenderKnob renders a radial Knob gauge (hf-knob rk-knob).
func RenderKnob(p KnobProps) template.HTML {
	classes := []string{"hf-knob", "rk-knob"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	size := p.Size
	if size <= 0 {
		size = 100
	}
	maxVal := p.Max
	if maxVal <= p.Min {
		maxVal = p.Min + 100
	}
	ratio := (p.Value - p.Min) / (maxVal - p.Min)
	if ratio < 0 {
		ratio = 0
	} else if ratio > 1 {
		ratio = 1
	}
	circ := 2 * math.Pi * 40
	dashOffset := circ * (1 - ratio)
	return template.HTML(fmt.Sprintf(
		`<div class="%s" role="slider" aria-valuemin="%g" aria-valuemax="%g" aria-valuenow="%g"><svg class="hf-knob__svg" width="%d" height="%d" viewBox="0 0 100 100"><circle class="hf-knob__track" cx="50" cy="50" r="40" fill="none" stroke-width="8" /><circle class="hf-knob__progress" cx="50" cy="50" r="40" fill="none" stroke-width="8" stroke-dasharray="%.2f" stroke-dashoffset="%.2f" /><text class="hf-knob__value" x="50" y="54" text-anchor="middle">%g%s</text></svg></div>`,
		html.EscapeString(strings.Join(classes, " ")),
		p.Min, maxVal, p.Value,
		size, size,
		circ, dashOffset,
		p.Value, html.EscapeString(p.Suffix),
	))
}

// FloatLabelProps configures RenderFloatLabel.
type FloatLabelProps struct {
	InputID   string
	Label     string
	InputHTML template.HTML
	ClassName string
}

// RenderFloatLabel renders a FloatLabel wrapper (hf-floatlabel rk-floatlabel).
func RenderFloatLabel(p FloatLabelProps) template.HTML {
	classes := []string{"hf-floatlabel", "rk-floatlabel"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	return template.HTML(fmt.Sprintf(`<span class="%s">%s<label for="%s">%s</label></span>`, html.EscapeString(strings.Join(classes, " ")), string(p.InputHTML), html.EscapeString(p.InputID), html.EscapeString(p.Label)))
}
