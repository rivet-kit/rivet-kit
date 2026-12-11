package rivetkit

import (
	"fmt"
	"html"
	"html/template"
	"strings"
)

// CardProps configures RenderCard.
type CardProps struct {
	Title     string
	SubTitle  string
	Content   string
	Footer    string
	ClassName string
}

// RenderCard renders a Card container (hf-card rk-card).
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

// RenderDivider renders a Divider separator (hf-divider rk-divider).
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
	return template.HTML(fmt.Sprintf(`<div class="%s" role="separator" aria-orientation="%s"></div>`, html.EscapeString(strings.Join(classes, " ")), aria))
}

// RenderPanel renders a Panel container (hf-panel rk-panel).
func RenderPanel(header string, content string) template.HTML {
	headerHTML := ""
	if header != "" {
		headerHTML = fmt.Sprintf(`<div class="hf-panel__header"><span class="hf-panel__title">%s</span></div>`, html.EscapeString(header))
	}
	return template.HTML(fmt.Sprintf(`<div class="hf-panel rk-panel">%s<div class="hf-panel__content">%s</div></div>`, headerHTML, html.EscapeString(content)))
}

// AccordionItem represents a collapsible section in RenderAccordion.
type AccordionItem struct {
	Header   string
	Content  string
	Expanded bool
}

// AccordionProps configures RenderAccordion.
type AccordionProps struct {
	Items     []AccordionItem
	ClassName string
}

// RenderAccordion renders an accessible Accordion (hf-accordion rk-accordion).
func RenderAccordion(p AccordionProps) template.HTML {
	classes := []string{"hf-accordion", "rk-accordion"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var sections strings.Builder
	for _, item := range p.Items {
		itemCls := "hf-accordion__item"
		ariaExp := "false"
		hiddenAttr := " hidden"
		if item.Expanded {
			itemCls = "hf-accordion__item hf-accordion-item--expanded"
			ariaExp = "true"
			hiddenAttr = ""
		}
		sections.WriteString(fmt.Sprintf(
			`<div class="%s"><div class="hf-accordion__header"><button type="button" class="hf-accordion__trigger" aria-expanded="%s">%s</button></div><div class="hf-accordion__content"%s>%s</div></div>`,
			itemCls, ariaExp, html.EscapeString(item.Header), hiddenAttr, html.EscapeString(item.Content),
		))
	}
	return template.HTML(fmt.Sprintf(`<div class="%s">%s</div>`, html.EscapeString(strings.Join(classes, " ")), sections.String()))
}

// DialogProps configures RenderDialog.
type DialogProps struct {
	Title     string
	Content   string
	Footer    string
	Visible   bool
	Closable  bool
	ClassName string
}

// RenderDialog renders an accessible modal Dialog (hf-dialog rk-dialog).
func RenderDialog(p DialogProps) template.HTML {
	classes := []string{"hf-dialog", "rk-dialog"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	hiddenAttr := " hidden"
	if p.Visible {
		hiddenAttr = ""
	}
	closeHTML := ""
	if p.Closable {
		closeHTML = `<button type="button" class="hf-dialog__close" aria-label="Close">&times;</button>`
	}
	footerHTML := ""
	if p.Footer != "" {
		footerHTML = fmt.Sprintf(`<div class="hf-dialog__footer">%s</div>`, html.EscapeString(p.Footer))
	}
	return template.HTML(fmt.Sprintf(
		`<div class="%s" role="dialog" aria-modal="true" aria-label="%s"%s><div class="hf-dialog__panel"><div class="hf-dialog__header"><h2 class="hf-dialog__title">%s</h2>%s</div><div class="hf-dialog__content">%s</div>%s</div></div>`,
		html.EscapeString(strings.Join(classes, " ")),
		html.EscapeString(p.Title),
		hiddenAttr,
		html.EscapeString(p.Title),
		closeHTML,
		html.EscapeString(p.Content),
		footerHTML,
	))
}

// DrawerPosition selects the viewport edge for RenderDrawer.
type DrawerPosition string

// Supported DrawerPosition values.
const (
	DrawerLeft   DrawerPosition = "left"
	DrawerRight  DrawerPosition = "right"
	DrawerTop    DrawerPosition = "top"
	DrawerBottom DrawerPosition = "bottom"
)

// Class returns the hf-drawer--* placement modifier class.
func (pos DrawerPosition) Class() string {
	switch pos {
	case DrawerLeft:
		return "hf-drawer--left"
	case DrawerTop:
		return "hf-drawer--top"
	case DrawerBottom:
		return "hf-drawer--bottom"
	default:
		return "hf-drawer--right"
	}
}

// DrawerProps configures RenderDrawer.
type DrawerProps struct {
	Title     string
	Content   string
	Position  DrawerPosition
	Visible   bool
	ClassName string
}

// RenderDrawer renders a slide-over Drawer panel (hf-drawer rk-drawer).
func RenderDrawer(p DrawerProps) template.HTML {
	classes := []string{"hf-drawer", "rk-drawer", p.Position.Class()}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	hiddenAttr := " hidden"
	if p.Visible {
		hiddenAttr = ""
	}
	return template.HTML(fmt.Sprintf(
		`<div class="%s" role="dialog" aria-modal="true" aria-label="%s"%s><div class="hf-drawer__panel"><div class="hf-drawer__header"><h2 class="hf-drawer__title">%s</h2><button type="button" class="hf-drawer__close" aria-label="Close">&times;</button></div><div class="hf-drawer__content">%s</div></div></div>`,
		html.EscapeString(strings.Join(classes, " ")),
		html.EscapeString(p.Title),
		hiddenAttr,
		html.EscapeString(p.Title),
		html.EscapeString(p.Content),
	))
}

// FieldsetProps configures RenderFieldset.
type FieldsetProps struct {
	Legend     string
	Content    string
	Toggleable bool
	ClassName  string
}

// RenderFieldset renders a semantic Fieldset container (hf-fieldset rk-fieldset).
func RenderFieldset(p FieldsetProps) template.HTML {
	classes := []string{"hf-fieldset", "rk-fieldset"}
	if p.Toggleable {
		classes = append(classes, "hf-fieldset--toggleable")
	}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	return template.HTML(fmt.Sprintf(
		`<fieldset class="%s"><legend class="hf-fieldset__legend">%s</legend><div class="hf-fieldset__content">%s</div></fieldset>`,
		html.EscapeString(strings.Join(classes, " ")),
		html.EscapeString(p.Legend),
		html.EscapeString(p.Content),
	))
}

// ToolbarProps configures RenderToolbar.
type ToolbarProps struct {
	Start     string
	Center    string
	End       string
	AriaLabel string
	ClassName string
}

// RenderToolbar renders a Toolbar container (hf-toolbar rk-toolbar).
func RenderToolbar(p ToolbarProps) template.HTML {
	classes := []string{"hf-toolbar", "rk-toolbar"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	ariaAttr := ""
	if p.AriaLabel != "" {
		ariaAttr = fmt.Sprintf(` aria-label="%s"`, html.EscapeString(p.AriaLabel))
	}
	centerHTML := ""
	if p.Center != "" {
		centerHTML = fmt.Sprintf(`<div class="hf-toolbar__center">%s</div>`, html.EscapeString(p.Center))
	}
	return template.HTML(fmt.Sprintf(
		`<div class="%s" role="toolbar"%s><div class="hf-toolbar__start">%s</div>%s<div class="hf-toolbar__end">%s</div></div>`,
		html.EscapeString(strings.Join(classes, " ")),
		ariaAttr,
		html.EscapeString(p.Start),
		centerHTML,
		html.EscapeString(p.End),
	))
}
