package rivetkit

import (
	"fmt"
	"html"
	"html/template"
	"strings"
)

// ComponentSpec maps a canonical Rivet Kit component name to its dual BEM classes.
type ComponentSpec struct {
	Name string
	Bem  string
	Rk   string
}

// Components lists all 48 Rivet Kit component contracts in alphabetical order.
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

// GetComponentSpec looks up a ComponentSpec by its canonical PascalCase name.
func GetComponentSpec(name string) (ComponentSpec, bool) {
	for _, spec := range Components {
		if spec.Name == name {
			return spec, true
		}
	}
	return ComponentSpec{}, false
}

// ComponentClasses returns the dual hf-* rk-* class list for a component,
// optionally appending extra whitespace-trimmed classes.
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

// RenderComponent renders a generic HTML element with the component's dual BEM classes.
// The class attribute is HTML-escaped; innerHTML is inserted directly to allow composing
// child Rivet Kit HTML fragments.
func RenderComponent(name string, tag string, extraClass string, innerHTML string) template.HTML {
	classes := html.EscapeString(ComponentClasses(name, extraClass))
	if tag == "" {
		tag = "div"
	}
	return template.HTML(fmt.Sprintf(`<%s class="%s">%s</%s>`, tag, classes, innerHTML, tag))
}

// Severity represents the semantic visual tone shared across components.
type Severity string

// Supported Severity values.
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

// BtnClass returns the hf-btn--* BEM modifier class for the severity.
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

// BadgeClass returns the hf-badge--* BEM modifier class for the severity.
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

// TagClass returns the hf-tag--* BEM modifier class for the severity.
func (s Severity) TagClass() string {
	return "hf-tag--" + s.name()
}

// MessageClass returns the hf-message--* BEM modifier class for the severity.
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

// ToastClass returns the hf-toast-item--* BEM modifier class for the severity.
func (s Severity) ToastClass() string {
	switch s {
	case SeveritySuccess:
		return "hf-toast-item--success"
	case SeverityWarn:
		return "hf-toast-item--warn"
	case SeverityDanger:
		return "hf-toast-item--danger"
	default:
		return "hf-toast-item--info"
	}
}

// Size represents the standard three-step size scale for components.
type Size string

// Supported Size values.
const (
	SizeSmall  Size = "small"
	SizeMedium Size = "medium"
	SizeLarge  Size = "large"
)

// BtnClass returns the hf-btn--* size modifier class.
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

// BadgeClass returns the hf-badge--* size modifier class.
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

// AvatarClass returns the hf-avatar--* size modifier class.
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
