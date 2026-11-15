package rivetkit

import (
	"fmt"
	"html/template"
	"strings"
)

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

	classAttr := strings.Join(classes, " ")
	idAttr := ""
	if p.ID != "" {
		idAttr = fmt.Sprintf(` id="%s"`, p.ID)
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
		labelHTML = fmt.Sprintf(`<span class="hf-btn__label">%s</span>`, p.Label)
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

	classAttr := strings.Join(classes, " ")
	content := p.Value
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
		inner.WriteString(fmt.Sprintf(`<div class="hf-card__title">%s</div>`, p.Title))
	}
	if p.SubTitle != "" {
		inner.WriteString(fmt.Sprintf(`<div class="hf-card__subtitle">%s</div>`, p.SubTitle))
	}
	if p.Content != "" {
		inner.WriteString(fmt.Sprintf(`<div class="hf-card__content">%s</div>`, p.Content))
	}
	if p.Footer != "" {
		inner.WriteString(fmt.Sprintf(`<div class="hf-card__footer">%s</div>`, p.Footer))
	}

	raw := fmt.Sprintf(`<div class="%s">%s</div>`, strings.Join(classes, " "), inner.String())
	return template.HTML(raw)
}
