package rivetkit

import (
	"fmt"
	"html"
	"html/template"
	"strings"
)

// BadgeProps configures RenderBadge.
type BadgeProps struct {
	Value     string
	Severity  Severity
	Size      Size
	Dot       bool
	Pill      bool
	ClassName string
}

// RenderBadge renders a Badge component (hf-badge rk-badge).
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

// TagProps configures RenderTag.
type TagProps struct {
	Value     string
	Severity  Severity
	Rounded   bool
	ClassName string
}

// RenderTag renders a Tag component (hf-tag rk-tag).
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

// RenderSkeleton renders a Skeleton loading placeholder (hf-skeleton rk-skeleton).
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
	return template.HTML(fmt.Sprintf(`<div class="%s" style="width:%s;height:%s" aria-hidden="true"></div>`, strings.Join(classes, " "), html.EscapeString(width), html.EscapeString(height)))
}

// RenderProgressBar renders a ProgressBar component (hf-progressbar rk-progressbar).
// Values are clamped to the 0..100 range.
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

// RenderProgressSpinner renders a ProgressSpinner indicator (hf-progress-spinner rk-progress-spinner).
func RenderProgressSpinner(size int, label string) template.HTML {
	if size <= 0 {
		size = 32
	}
	if label == "" {
		label = "Loading"
	}
	return template.HTML(fmt.Sprintf(`<div class="hf-progressspinner hf-progress-spinner rk-progress-spinner" role="status" aria-label="%s" style="width:%dpx;height:%dpx"></div>`, html.EscapeString(label), size, size))
}

// RenderMessage renders a block Message alert (hf-message rk-message).
func RenderMessage(text string, severity Severity) template.HTML {
	return template.HTML(fmt.Sprintf(`<div class="hf-message rk-message %s" role="alert"><div class="hf-message__text">%s</div></div>`, severity.MessageClass(), html.EscapeString(text)))
}

// RenderInlineMessage renders an InlineMessage status indicator (hf-inline-message rk-inline-message).
func RenderInlineMessage(text string, severity Severity) template.HTML {
	return template.HTML(fmt.Sprintf(`<span class="hf-inline-message rk-inline-message hf-inline-message--%s" role="status"><span class="hf-inline-message__text">%s</span></span>`, severity.name(), html.EscapeString(text)))
}

// ToastProps configures RenderToast.
type ToastProps struct {
	Summary   string
	Detail    string
	Severity  Severity
	Closable  bool
	ClassName string
}

// RenderToast renders a Toast notification item (hf-toast rk-toast).
func RenderToast(p ToastProps) template.HTML {
	classes := []string{"hf-toast", "rk-toast", "hf-toast-item", p.Severity.ToastClass()}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	detailHTML := ""
	if p.Detail != "" {
		detailHTML = fmt.Sprintf(`<div class="hf-toast-detail">%s</div>`, html.EscapeString(p.Detail))
	}
	closeHTML := ""
	if p.Closable {
		closeHTML = `<button type="button" class="hf-toast-close" aria-label="Close">&times;</button>`
	}
	return template.HTML(fmt.Sprintf(
		`<div class="%s" role="status" aria-live="polite"><div class="hf-toast-content"><div class="hf-toast-title">%s</div>%s</div>%s</div>`,
		html.EscapeString(strings.Join(classes, " ")),
		html.EscapeString(p.Summary),
		detailHTML,
		closeHTML,
	))
}
