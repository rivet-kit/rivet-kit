package rivetkit

import (
	"fmt"
	"html"
	"html/template"
	"strings"
)

// AvatarProps configures RenderAvatar.
type AvatarProps struct {
	Label     string
	Image     string
	Size      Size
	Circle    bool
	ClassName string
}

// RenderAvatar renders an Avatar component (hf-avatar rk-avatar).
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

// ChipProps configures RenderChip.
type ChipProps struct {
	Label     string
	Icon      string
	ClassName string
}

// RenderChip renders a Chip component (hf-chip rk-chip).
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

// RenderStatsCard renders a StatsCard metric tile (hf-stats-card rk-stats-card).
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

// HfIconProps configures RenderHfIcon.
type HfIconProps struct {
	Name      string
	Size      int
	ClassName string
}

// RenderHfIcon renders an HfIcon SVG element (hf-icon rk-icon), falling back
// to the "fallback" glyph when the requested icon name is not found.
func RenderHfIcon(p HfIconProps) template.HTML {
	out := RenderSVG(p.Name, p.Size, p.ClassName)
	if out == "" {
		return RenderSVG("fallback", p.Size, p.ClassName)
	}
	return out
}

// ImageProps configures RenderImage.
type ImageProps struct {
	Src       string
	Alt       string
	Width     string
	Height    string
	Preview   bool
	ClassName string
}

// RenderImage renders an Image component (hf-image rk-image).
func RenderImage(p ImageProps) template.HTML {
	classes := []string{"hf-image", "rk-image"}
	if p.Preview {
		classes = append(classes, "hf-image--previewable")
	}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	wAttr := ""
	if p.Width != "" {
		wAttr = fmt.Sprintf(` width="%s"`, html.EscapeString(p.Width))
	}
	hAttr := ""
	if p.Height != "" {
		hAttr = fmt.Sprintf(` height="%s"`, html.EscapeString(p.Height))
	}
	return template.HTML(fmt.Sprintf(`<span class="%s"><img class="hf-image__img" src="%s" alt="%s"%s%s /></span>`, html.EscapeString(strings.Join(classes, " ")), html.EscapeString(p.Src), html.EscapeString(p.Alt), wAttr, hAttr))
}

// PremiumBadgeProps configures RenderPremiumBadge.
type PremiumBadgeProps struct {
	Label     string
	Icon      string
	ClassName string
}

// RenderPremiumBadge renders a PremiumBadge component (hf-premium-badge rk-premium-badge).
func RenderPremiumBadge(p PremiumBadgeProps) template.HTML {
	classes := []string{"hf-premium-badge", "rk-premium-badge"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	iconName := p.Icon
	if iconName == "" {
		iconName = "crown"
	}
	label := p.Label
	if label == "" {
		label = "Pro"
	}
	iconHTML := string(RenderSVG(iconName, 14, "hf-premium-badge__icon"))
	return template.HTML(fmt.Sprintf(`<span class="%s">%s<span class="hf-premium-badge__label">%s</span></span>`, html.EscapeString(strings.Join(classes, " ")), iconHTML, html.EscapeString(label)))
}

// SortOrder represents the ARIA sort direction for DataTableColumn.
type SortOrder string

// Supported SortOrder values.
const (
	SortNone       SortOrder = "none"
	SortAscending  SortOrder = "ascending"
	SortDescending SortOrder = "descending"
)

func (s SortOrder) ariaSort() string {
	switch s {
	case SortAscending:
		return "ascending"
	case SortDescending:
		return "descending"
	default:
		return "none"
	}
}

// DataTableColumn defines a column header in RenderDataTable.
type DataTableColumn struct {
	Field     string
	Header    string
	Sortable  bool
	SortOrder SortOrder
}

// ColumnProps configures RenderColumn.
type ColumnProps struct {
	Field     string
	Header    string
	ClassName string
}

// RenderColumn renders a standalone Column header cell (hf-column rk-column).
func RenderColumn(p ColumnProps) template.HTML {
	classes := []string{"hf-column", "rk-column"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	return template.HTML(fmt.Sprintf(`<th scope="col" class="%s" data-field="%s">%s</th>`, html.EscapeString(strings.Join(classes, " ")), html.EscapeString(p.Field), html.EscapeString(p.Header)))
}

// DataTableProps configures RenderDataTable.
type DataTableProps struct {
	Columns      []DataTableColumn
	Rows         [][]string
	Striped      bool
	EmptyMessage string
	Caption      string
	ClassName    string
}

// RenderDataTable renders an accessible DataTable (hf-datatable rk-datatable).
func RenderDataTable(p DataTableProps) template.HTML {
	wrapClasses := []string{"hf-data-table-wrap", "hf-datatable", "rk-datatable"}
	if p.ClassName != "" {
		wrapClasses = append(wrapClasses, p.ClassName)
	}
	tableClass := "hf-data-table"
	if p.Striped {
		tableClass = "hf-data-table hf-data-table--striped"
	}
	var b strings.Builder
	b.WriteString(fmt.Sprintf(`<div class="%s"><table class="%s">`, html.EscapeString(strings.Join(wrapClasses, " ")), tableClass))
	if p.Caption != "" {
		b.WriteString(fmt.Sprintf(`<caption>%s</caption>`, html.EscapeString(p.Caption)))
	}
	b.WriteString(`<thead><tr>`)
	for _, col := range p.Columns {
		if col.Sortable {
			b.WriteString(fmt.Sprintf(`<th scope="col" class="hf-data-table__th--sortable" aria-sort="%s" data-field="%s"><button type="button" class="hf-data-table__sort-btn">%s</button></th>`, col.SortOrder.ariaSort(), html.EscapeString(col.Field), html.EscapeString(col.Header)))
		} else {
			b.WriteString(fmt.Sprintf(`<th scope="col" data-field="%s">%s</th>`, html.EscapeString(col.Field), html.EscapeString(col.Header)))
		}
	}
	b.WriteString(`</tr></thead><tbody>`)
	if len(p.Rows) == 0 {
		colSpan := len(p.Columns)
		if colSpan < 1 {
			colSpan = 1
		}
		empty := p.EmptyMessage
		if empty == "" {
			empty = "No records found"
		}
		b.WriteString(fmt.Sprintf(`<tr class="hf-data-table__empty-row"><td colspan="%d">%s</td></tr>`, colSpan, html.EscapeString(empty)))
	} else {
		for _, row := range p.Rows {
			b.WriteString(`<tr>`)
			for _, cell := range row {
				b.WriteString(fmt.Sprintf(`<td>%s</td>`, html.EscapeString(cell)))
			}
			b.WriteString(`</tr>`)
		}
	}
	b.WriteString(`</tbody></table></div>`)
	return template.HTML(b.String())
}

// DataViewLayout selects list or grid rendering in RenderDataView.
type DataViewLayout string

// Supported DataViewLayout values.
const (
	DataViewList DataViewLayout = "list"
	DataViewGrid DataViewLayout = "grid"
)

// DataViewProps configures RenderDataView.
type DataViewProps struct {
	Items        []string
	Layout       DataViewLayout
	EmptyMessage string
	ClassName    string
}

// RenderDataView renders a DataView collection container (hf-dataview rk-dataview).
func RenderDataView(p DataViewProps) template.HTML {
	layoutCls := "hf-dataview--list"
	if p.Layout == DataViewGrid {
		layoutCls = "hf-dataview--grid"
	}
	classes := []string{"hf-dataview", "rk-dataview", layoutCls}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var inner strings.Builder
	if len(p.Items) == 0 {
		empty := p.EmptyMessage
		if empty == "" {
			empty = "No items"
		}
		inner.WriteString(fmt.Sprintf(`<div class="hf-dataview__item">%s</div>`, html.EscapeString(empty)))
	} else {
		for _, item := range p.Items {
			inner.WriteString(fmt.Sprintf(`<div class="hf-dataview__item">%s</div>`, html.EscapeString(item)))
		}
	}
	return template.HTML(fmt.Sprintf(`<div class="%s">%s</div>`, html.EscapeString(strings.Join(classes, " ")), inner.String()))
}

// CarouselItem represents a slide inside RenderCarousel.
type CarouselItem struct {
	Title       string
	Description string
}

// CarouselProps configures RenderCarousel.
type CarouselProps struct {
	Items     []CarouselItem
	AriaLabel string
	ClassName string
}

// RenderCarousel renders a Carousel component (hf-carousel rk-carousel).
func RenderCarousel(p CarouselProps) template.HTML {
	classes := []string{"hf-carousel", "rk-carousel"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	aria := p.AriaLabel
	if aria == "" {
		aria = "Carousel"
	}
	var slides strings.Builder
	for _, item := range p.Items {
		desc := ""
		if item.Description != "" {
			desc = fmt.Sprintf(`<p>%s</p>`, html.EscapeString(item.Description))
		}
		slides.WriteString(fmt.Sprintf(`<div class="hf-carousel__item"><strong>%s</strong>%s</div>`, html.EscapeString(item.Title), desc))
	}
	return template.HTML(fmt.Sprintf(
		`<div class="%s" role="region" aria-roledescription="carousel" aria-label="%s"><div class="hf-carousel__content"><button type="button" class="hf-carousel__prev" aria-label="Previous slide">&lsaquo;</button><div class="hf-carousel__items">%s</div><button type="button" class="hf-carousel__next" aria-label="Next slide">&rsaquo;</button></div></div>`,
		html.EscapeString(strings.Join(classes, " ")),
		html.EscapeString(aria),
		slides.String(),
	))
}

// TimelineEvent represents an entry in RenderTimeline.
type TimelineEvent struct {
	Status      string
	Date        string
	Description string
}

// TimelineProps configures RenderTimeline.
type TimelineProps struct {
	Events     []TimelineEvent
	Horizontal bool
	ClassName  string
}

// RenderTimeline renders a Timeline component (hf-timeline rk-timeline).
func RenderTimeline(p TimelineProps) template.HTML {
	classes := []string{"hf-timeline", "rk-timeline"}
	if p.Horizontal {
		classes = append(classes, "hf-timeline--horizontal")
	}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var items strings.Builder
	for _, ev := range p.Events {
		dateHTML := ""
		if ev.Date != "" {
			dateHTML = fmt.Sprintf(`<div class="hf-timeline__date">%s</div>`, html.EscapeString(ev.Date))
		}
		descHTML := ""
		if ev.Description != "" {
			descHTML = fmt.Sprintf(`<div class="hf-timeline__desc">%s</div>`, html.EscapeString(ev.Description))
		}
		items.WriteString(fmt.Sprintf(
			`<div class="hf-timeline__event"><div class="hf-timeline__marker"><span class="hf-timeline__marker-dot"></span><span class="hf-timeline__connector"></span></div><div class="hf-timeline__content"><div class="hf-timeline__status">%s</div>%s%s</div></div>`,
			html.EscapeString(ev.Status),
			dateHTML,
			descHTML,
		))
	}
	return template.HTML(fmt.Sprintf(`<div class="%s">%s</div>`, html.EscapeString(strings.Join(classes, " ")), items.String()))
}
