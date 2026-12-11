package rivetkit

import (
	"fmt"
	"html"
	"html/template"
	"strings"
)

type ComponentSpec struct {
	Name string
	Bem  string
	Rk   string
}

var Components = []ComponentSpec{
	{Name: "Accordion", Bem: "hf-accordion", Rk: "rk-accordion"},
	{Name: "AppFooter", Bem: "hf-app-footer", Rk: "rk-app-footer"},
	{Name: "AppNavbar", Bem: "hf-navbar", Rk: "rk-navbar"},
	{Name: "Avatar", Bem: "hf-avatar", Rk: "rk-avatar"},
	{Name: "Badge", Bem: "hf-badge", Rk: "rk-badge"},
	{Name: "Breadcrumb", Bem: "hf-breadcrumb", Rk: "rk-breadcrumb"},
	{Name: "Button", Bem: "hf-btn", Rk: "rk-btn"},
	{Name: "Card", Bem: "hf-card", Rk: "rk-card"},
	{Name: "Carousel", Bem: "hf-carousel", Rk: "rk-carousel"},
	{Name: "Checkbox", Bem: "hf-checkbox", Rk: "rk-checkbox"},
	{Name: "Chip", Bem: "hf-chip", Rk: "rk-chip"},
	{Name: "Column", Bem: "hf-column", Rk: "rk-column"},
	{Name: "DataTable", Bem: "hf-datatable", Rk: "rk-datatable"},
	{Name: "DataView", Bem: "hf-dataview", Rk: "rk-dataview"},
	{Name: "Dialog", Bem: "hf-dialog", Rk: "rk-dialog"},
	{Name: "Divider", Bem: "hf-divider", Rk: "rk-divider"},
	{Name: "Drawer", Bem: "hf-drawer", Rk: "rk-drawer"},
	{Name: "Fieldset", Bem: "hf-fieldset", Rk: "rk-fieldset"},
	{Name: "FloatLabel", Bem: "hf-floatlabel", Rk: "rk-floatlabel"},
	{Name: "HfIcon", Bem: "hf-icon", Rk: "rk-icon"},
	{Name: "Image", Bem: "hf-image", Rk: "rk-image"},
	{Name: "InlineMessage", Bem: "hf-inline-message", Rk: "rk-inline-message"},
	{Name: "InputNumber", Bem: "hf-inputnumber", Rk: "rk-inputnumber"},
	{Name: "InputText", Bem: "hf-inputtext", Rk: "rk-inputtext"},
	{Name: "Knob", Bem: "hf-knob", Rk: "rk-knob"},
	{Name: "Menu", Bem: "hf-menu", Rk: "rk-menu"},
	{Name: "Message", Bem: "hf-message", Rk: "rk-message"},
	{Name: "MultiSelect", Bem: "hf-multiselect", Rk: "rk-multiselect"},
	{Name: "Paginator", Bem: "hf-paginator", Rk: "rk-paginator"},
	{Name: "Panel", Bem: "hf-panel", Rk: "rk-panel"},
	{Name: "Password", Bem: "hf-password", Rk: "rk-password"},
	{Name: "PremiumBadge", Bem: "hf-premium-badge", Rk: "rk-premium-badge"},
	{Name: "ProgressBar", Bem: "hf-progressbar", Rk: "rk-progressbar"},
	{Name: "ProgressSpinner", Bem: "hf-progress-spinner", Rk: "rk-progress-spinner"},
	{Name: "RadioButton", Bem: "hf-radiobutton", Rk: "rk-radiobutton"},
	{Name: "Rating", Bem: "hf-rating", Rk: "rk-rating"},
	{Name: "Select", Bem: "hf-select", Rk: "rk-select"},
	{Name: "Skeleton", Bem: "hf-skeleton", Rk: "rk-skeleton"},
	{Name: "Slider", Bem: "hf-slider", Rk: "rk-slider"},
	{Name: "StatsCard", Bem: "hf-stats-card", Rk: "rk-stats-card"},
	{Name: "Steps", Bem: "hf-steps", Rk: "rk-steps"},
	{Name: "Tabs", Bem: "hf-tabs", Rk: "rk-tabs"},
	{Name: "Tag", Bem: "hf-tag", Rk: "rk-tag"},
	{Name: "Textarea", Bem: "hf-textarea", Rk: "rk-textarea"},
	{Name: "Timeline", Bem: "hf-timeline", Rk: "rk-timeline"},
	{Name: "Toast", Bem: "hf-toast", Rk: "rk-toast"},
	{Name: "ToggleSwitch", Bem: "hf-toggleswitch", Rk: "rk-toggleswitch"},
	{Name: "Toolbar", Bem: "hf-toolbar", Rk: "rk-toolbar"},
}

func GetComponentSpec(name string) (ComponentSpec, bool) {
	for _, spec := range Components {
		if spec.Name == name {
			return spec, true
		}
	}
	return ComponentSpec{}, false
}

func ComponentClasses(name string, extra string) string {
	spec, ok := GetComponentSpec(name)
	if !ok {
		return strings.TrimSpace(extra)
	}
	trimmed := strings.TrimSpace(extra)
	if trimmed == "" {
		return spec.Bem + " " + spec.Rk
	}
	return spec.Bem + " " + spec.Rk + " " + trimmed
}

func RenderComponent(name string, tag string, extraClass string, innerHTML string) template.HTML {
	classes := ComponentClasses(name, extraClass)
	if tag == "" {
		tag = "div"
	}
	return template.HTML(fmt.Sprintf(`<%s class="%s">%s</%s>`, tag, classes, innerHTML, tag))
}

type ButtonVariant string

const (
	VariantSolid    ButtonVariant = "solid"
	VariantOutlined ButtonVariant = "outlined"
	VariantGhost    ButtonVariant = "ghost"
	VariantLink     ButtonVariant = "link"
	VariantText     ButtonVariant = "text"
)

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

type Severity string

const (
	SeverityPrimary   Severity = "primary"
	SeveritySecondary Severity = "secondary"
	SeveritySuccess   Severity = "success"
	SeverityInfo      Severity = "info"
	SeverityWarn      Severity = "warn"
	SeverityDanger    Severity = "danger"
	SeverityContrast  Severity = "contrast"
)

func (s Severity) name() string {
	if s == "" {
		return "primary"
	}
	return string(s)
}

func (s Severity) BtnClass() string {
	switch s {
	case SeveritySecondary:
		return "hf-btn--secondary"
	case SeveritySuccess:
		return "hf-btn--success"
	case SeverityInfo:
		return "hf-btn--info"
	case SeverityWarn:
		return "hf-btn--warn"
	case SeverityDanger:
		return "hf-btn--danger"
	case SeverityContrast:
		return "hf-btn--contrast"
	default:
		return "hf-btn--primary"
	}
}

func (s Severity) BadgeClass() string {
	switch s {
	case SeveritySecondary:
		return "hf-badge--secondary"
	case SeveritySuccess:
		return "hf-badge--success"
	case SeverityInfo:
		return "hf-badge--info"
	case SeverityWarn:
		return "hf-badge--warn"
	case SeverityDanger:
		return "hf-badge--danger"
	case SeverityContrast:
		return "hf-badge--contrast"
	default:
		return "hf-badge--primary"
	}
}

func (s Severity) TagClass() string {
	return "hf-tag--" + s.name()
}

func (s Severity) MessageClass() string {
	switch s {
	case SeveritySuccess:
		return "hf-message--success"
	case SeverityWarn:
		return "hf-message--warn"
	case SeverityDanger:
		return "hf-message--danger"
	default:
		return "hf-message--info"
	}
}

type Size string

const (
	SizeSmall  Size = "small"
	SizeMedium Size = "medium"
	SizeLarge  Size = "large"
)

func (sz Size) BtnClass() string {
	switch sz {
	case SizeSmall:
		return "hf-btn--sm"
	case SizeLarge:
		return "hf-btn--lg"
	default:
		return "hf-btn--md"
	}
}

func (sz Size) BadgeClass() string {
	switch sz {
	case SizeSmall:
		return "hf-badge--small"
	case SizeLarge:
		return "hf-badge--large"
	default:
		return "hf-badge--medium"
	}
}

func (sz Size) AvatarClass() string {
	switch sz {
	case SizeSmall:
		return "hf-avatar--sm"
	case SizeLarge:
		return "hf-avatar--large"
	default:
		return "hf-avatar--normal"
	}
}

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

type BadgeProps struct {
	Value     string
	Severity  Severity
	Size      Size
	Dot       bool
	Pill      bool
	ClassName string
}

func RenderBadge(p BadgeProps) template.HTML {
	classes := []string{"hf-badge", "rk-badge", p.Severity.BadgeClass(), p.Size.BadgeClass()}
	if p.Dot {
		classes = append(classes, "hf-badge--dot")
	}
	if p.Pill {
		classes = append(classes, "hf-badge--pill")
	}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}

	classAttr := html.EscapeString(strings.Join(classes, " "))
	content := html.EscapeString(p.Value)
	if p.Dot {
		content = ""
	}

	raw := fmt.Sprintf(`<span class="%s">%s</span>`, classAttr, content)
	return template.HTML(raw)
}

type CardProps struct {
	Title     string
	SubTitle  string
	Content   string
	Footer    string
	ClassName string
}

func RenderCard(p CardProps) template.HTML {
	classes := []string{"hf-card", "rk-card"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}

	var inner strings.Builder
	if p.Title != "" {
		inner.WriteString(fmt.Sprintf(`<div class="hf-card__title">%s</div>`, html.EscapeString(p.Title)))
	}
	if p.SubTitle != "" {
		inner.WriteString(fmt.Sprintf(`<div class="hf-card__subtitle">%s</div>`, html.EscapeString(p.SubTitle)))
	}
	if p.Content != "" {
		inner.WriteString(fmt.Sprintf(`<div class="hf-card__content">%s</div>`, html.EscapeString(p.Content)))
	}
	if p.Footer != "" {
		inner.WriteString(fmt.Sprintf(`<div class="hf-card__footer">%s</div>`, html.EscapeString(p.Footer)))
	}

	raw := fmt.Sprintf(`<div class="%s">%s</div>`, html.EscapeString(strings.Join(classes, " ")), inner.String())
	return template.HTML(raw)
}

type TagProps struct {
	Value     string
	Severity  Severity
	Rounded   bool
	ClassName string
}

func RenderTag(p TagProps) template.HTML {
	classes := []string{"hf-tag", "rk-tag", p.Severity.TagClass()}
	if p.Rounded {
		classes = append(classes, "hf-tag--rounded")
	}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	return template.HTML(fmt.Sprintf(`<span class="%s">%s</span>`, html.EscapeString(strings.Join(classes, " ")), html.EscapeString(p.Value)))
}

type ChipProps struct {
	Label     string
	Icon      string
	ClassName string
}

func RenderChip(p ChipProps) template.HTML {
	classes := []string{"hf-chip", "rk-chip"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	iconHTML := ""
	if p.Icon != "" {
		iconHTML = string(RenderSVG(p.Icon, 14, ""))
	}
	labelHTML := ""
	if p.Label != "" {
		labelHTML = fmt.Sprintf(`<span class="hf-chip__label rk-chip__label">%s</span>`, html.EscapeString(p.Label))
	}
	return template.HTML(fmt.Sprintf(`<span class="%s">%s%s</span>`, html.EscapeString(strings.Join(classes, " ")), iconHTML, labelHTML))
}

type AvatarProps struct {
	Label     string
	Image     string
	Size      Size
	Circle    bool
	ClassName string
}

func RenderAvatar(p AvatarProps) template.HTML {
	shapeClass := "hf-avatar--square"
	if p.Circle {
		shapeClass = "hf-avatar--circle"
	}
	classes := []string{"hf-avatar", "rk-avatar", p.Size.AvatarClass(), shapeClass}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	inner := fmt.Sprintf(`<span>%s</span>`, html.EscapeString(p.Label))
	if p.Image != "" {
		inner = fmt.Sprintf(`<img src="%s" alt="%s" />`, html.EscapeString(p.Image), html.EscapeString(p.Label))
	}
	return template.HTML(fmt.Sprintf(`<div class="%s">%s</div>`, html.EscapeString(strings.Join(classes, " ")), inner))
}

func RenderDivider(vertical bool, className string) template.HTML {
	orient := "hf-divider--horizontal"
	aria := "horizontal"
	if vertical {
		orient = "hf-divider--vertical"
		aria = "vertical"
	}
	classes := []string{"hf-divider", "rk-divider", orient}
	if className != "" {
		classes = append(classes, className)
	}
	return template.HTML(fmt.Sprintf(`<div class="%s" role="separator" aria-orientation="%s"></div>`, strings.Join(classes, " "), aria))
}

func RenderSkeleton(width string, height string, circle bool) template.HTML {
	classes := []string{"hf-skeleton", "rk-skeleton"}
	if circle {
		classes = append(classes, "hf-skeleton--circle")
	}
	if width == "" {
		width = "100%"
	}
	if height == "" {
		height = "1rem"
	}
	return template.HTML(fmt.Sprintf(`<div class="%s" style="width:%s;height:%s" aria-hidden="true"></div>`, strings.Join(classes, " "), width, height))
}

func RenderProgressBar(value int, showValue bool) template.HTML {
	if value < 0 {
		value = 0
	} else if value > 100 {
		value = 100
	}
	label := ""
	if showValue {
		label = fmt.Sprintf(`<span class="hf-progressbar__label">%d%%</span>`, value)
	}
	return template.HTML(fmt.Sprintf(`<div class="hf-progressbar rk-progressbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="%d"><div class="hf-progressbar__value" style="width:%d%%">%s</div></div>`, value, value, label))
}

func RenderProgressSpinner(size int, label string) template.HTML {
	if size <= 0 {
		size = 32
	}
	if label == "" {
		label = "Loading"
	}
	return template.HTML(fmt.Sprintf(`<div class="hf-progressspinner hf-progress-spinner rk-progress-spinner" role="status" aria-label="%s" style="width:%dpx;height:%dpx"></div>`, html.EscapeString(label), size, size))
}

func RenderMessage(text string, severity Severity) template.HTML {
	return template.HTML(fmt.Sprintf(`<div class="hf-message rk-message %s" role="alert"><div class="hf-message__text">%s</div></div>`, severity.MessageClass(), html.EscapeString(text)))
}

func RenderInlineMessage(text string, severity Severity) template.HTML {
	return template.HTML(fmt.Sprintf(`<span class="hf-inline-message rk-inline-message hf-inline-message--%s" role="status"><span class="hf-inline-message__text">%s</span></span>`, severity.name(), html.EscapeString(text)))
}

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

func RenderStatsCard(label string, value string, help string, highlight bool) template.HTML {
	classes := []string{"hf-stats-card", "rk-stats-card"}
	if highlight {
		classes = append(classes, "hf-stats-card--highlight", "rk-stats-card--highlight")
	}
	helpHTML := ""
	if help != "" {
		helpHTML = fmt.Sprintf(`<div class="hf-stats-card__help rk-stats-card__help">%s</div>`, html.EscapeString(help))
	}
	return template.HTML(fmt.Sprintf(`<div class="%s"><div class="hf-stats-card__header rk-stats-card__header"><span class="hf-stats-card__label rk-stats-card__label">%s</span></div><div class="hf-stats-card__value rk-stats-card__value">%s</div>%s</div>`, strings.Join(classes, " "), html.EscapeString(label), html.EscapeString(value), helpHTML))
}

func RenderPanel(header string, content string) template.HTML {
	headerHTML := ""
	if header != "" {
		headerHTML = fmt.Sprintf(`<div class="hf-panel__header"><span class="hf-panel__title">%s</span></div>`, html.EscapeString(header))
	}
	return template.HTML(fmt.Sprintf(`<div class="hf-panel rk-panel">%s<div class="hf-panel__content">%s</div></div>`, headerHTML, html.EscapeString(content)))
}
