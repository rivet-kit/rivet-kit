package rivetkit

import (
	"fmt"
	"html"
	"html/template"
	"strings"
)

// NavLink represents a navigation link item used in RenderAppNavbar and RenderAppFooter.
type NavLink struct {
	Label  string
	Href   string
	Active bool
}

// AppNavbarProps configures RenderAppNavbar.
type AppNavbarProps struct {
	Brand     string
	BrandHref string
	Links     []NavLink
	ClassName string
}

// RenderAppNavbar renders an AppNavbar header (hf-navbar rk-navbar).
func RenderAppNavbar(p AppNavbarProps) template.HTML {
	classes := []string{"hf-navbar", "rk-navbar"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	brandHref := p.BrandHref
	if brandHref == "" {
		brandHref = "/"
	}
	var links strings.Builder
	for _, link := range p.Links {
		cls := "hf-navbar__link"
		current := ""
		if link.Active {
			cls = "hf-navbar__link hf-navbar__link--active"
			current = ` aria-current="page"`
		}
		links.WriteString(fmt.Sprintf(`<a class="%s" href="%s"%s>%s</a>`, cls, html.EscapeString(link.Href), current, html.EscapeString(link.Label)))
	}
	return template.HTML(fmt.Sprintf(
		`<header class="%s"><div class="hf-navbar__inner"><a class="hf-navbar__brand" href="%s"><span class="hf-navbar__brand-text">%s</span></a><nav class="hf-navbar__nav" aria-label="Primary"><div class="hf-navbar__links">%s</div></nav></div></header>`,
		html.EscapeString(strings.Join(classes, " ")),
		html.EscapeString(brandHref),
		html.EscapeString(p.Brand),
		links.String(),
	))
}

// FooterColumn defines a titled group of links in RenderAppFooter.
type FooterColumn struct {
	Title string
	Links []NavLink
}

// AppFooterProps configures RenderAppFooter.
type AppFooterProps struct {
	AppName   string
	Tagline   string
	Copyright string
	Columns   []FooterColumn
	ClassName string
}

// RenderAppFooter renders an AppFooter landmark (hf-app-footer rk-app-footer).
func RenderAppFooter(p AppFooterProps) template.HTML {
	classes := []string{"hf-footer", "hf-app-footer", "rk-app-footer"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var b strings.Builder
	b.WriteString(fmt.Sprintf(`<footer class="%s"><div class="hf-footer__inner"><div class="hf-footer__brand-col"><div class="hf-footer__app-name">%s</div>`, html.EscapeString(strings.Join(classes, " ")), html.EscapeString(p.AppName)))
	if p.Tagline != "" {
		b.WriteString(fmt.Sprintf(`<p class="hf-footer__tagline">%s</p>`, html.EscapeString(p.Tagline)))
	}
	b.WriteString(`</div><div class="hf-footer__columns">`)
	for _, col := range p.Columns {
		b.WriteString(fmt.Sprintf(`<div class="hf-footer__column"><div class="hf-footer__column-title">%s</div><div class="hf-footer__links">`, html.EscapeString(col.Title)))
		for _, link := range col.Links {
			b.WriteString(fmt.Sprintf(`<a class="hf-footer__link" href="%s">%s</a>`, html.EscapeString(link.Href), html.EscapeString(link.Label)))
		}
		b.WriteString(`</div></div>`)
	}
	b.WriteString(`</div></div>`)
	if p.Copyright != "" {
		b.WriteString(fmt.Sprintf(`<div class="hf-footer__bottom"><span class="hf-footer__copyright">%s</span></div>`, html.EscapeString(p.Copyright)))
	}
	b.WriteString(`</footer>`)
	return template.HTML(b.String())
}

// BreadcrumbItem represents a single entry in RenderBreadcrumb.
type BreadcrumbItem struct {
	Label string
	Href  string
}

// BreadcrumbProps configures RenderBreadcrumb.
type BreadcrumbProps struct {
	Items     []BreadcrumbItem
	ClassName string
}

// RenderBreadcrumb renders a Breadcrumb navigation trail (hf-breadcrumb rk-breadcrumb).
func RenderBreadcrumb(p BreadcrumbProps) template.HTML {
	classes := []string{"hf-breadcrumb", "rk-breadcrumb"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var list strings.Builder
	for i, item := range p.Items {
		if i > 0 {
			list.WriteString(`<li class="hf-breadcrumb__separator" aria-hidden="true">/</li>`)
		}
		isLast := i+1 == len(p.Items)
		if item.Href != "" && !isLast {
			list.WriteString(fmt.Sprintf(`<li class="hf-breadcrumb__item"><a class="hf-breadcrumb__link" href="%s">%s</a></li>`, html.EscapeString(item.Href), html.EscapeString(item.Label)))
		} else {
			list.WriteString(fmt.Sprintf(`<li class="hf-breadcrumb__item"><span class="hf-breadcrumb__label" aria-current="page">%s</span></li>`, html.EscapeString(item.Label)))
		}
	}
	return template.HTML(fmt.Sprintf(`<nav class="%s" aria-label="Breadcrumb"><ol>%s</ol></nav>`, html.EscapeString(strings.Join(classes, " ")), list.String()))
}

// MenuItem represents a single item or separator in RenderMenu.
type MenuItem struct {
	Label     string
	Href      string
	Disabled  bool
	Separator bool
}

// MenuProps configures RenderMenu.
type MenuProps struct {
	Items     []MenuItem
	AriaLabel string
	ClassName string
}

// RenderMenu renders a Menu list (hf-menu rk-menu).
func RenderMenu(p MenuProps) template.HTML {
	classes := []string{"hf-menu", "rk-menu"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	ariaAttr := ""
	if p.AriaLabel != "" {
		ariaAttr = fmt.Sprintf(` aria-label="%s"`, html.EscapeString(p.AriaLabel))
	}
	var items strings.Builder
	for _, item := range p.Items {
		if item.Separator {
			items.WriteString(`<li class="hf-menu__separator" role="separator"></li>`)
			continue
		}
		itemCls := "hf-menu__item"
		disAttr := ""
		if item.Disabled {
			itemCls = "hf-menu__item hf-menu__item--disabled"
			disAttr = ` aria-disabled="true"`
		}
		if item.Href != "" && !item.Disabled {
			items.WriteString(fmt.Sprintf(`<li class="%s" role="menuitem"%s><a class="hf-menu__link" href="%s"><span class="hf-menu__label">%s</span></a></li>`, itemCls, disAttr, html.EscapeString(item.Href), html.EscapeString(item.Label)))
		} else {
			items.WriteString(fmt.Sprintf(`<li class="%s" role="menuitem"%s><span class="hf-menu__label">%s</span></li>`, itemCls, disAttr, html.EscapeString(item.Label)))
		}
	}
	return template.HTML(fmt.Sprintf(`<ul class="%s" role="menu"%s>%s</ul>`, html.EscapeString(strings.Join(classes, " ")), ariaAttr, items.String()))
}

// PaginatorProps configures RenderPaginator.
type PaginatorProps struct {
	CurrentPage int
	TotalPages  int
	ClassName   string
}

// RenderPaginator renders a Paginator navigation bar (hf-paginator rk-paginator).
func RenderPaginator(p PaginatorProps) template.HTML {
	classes := []string{"hf-paginator", "rk-paginator"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	total := p.TotalPages
	if total < 1 {
		total = 1
	}
	current := p.CurrentPage
	if current < 1 {
		current = 1
	} else if current > total {
		current = total
	}
	prevDis := ""
	if current <= 1 {
		prevDis = " disabled"
	}
	nextDis := ""
	if current >= total {
		nextDis = " disabled"
	}
	var pages strings.Builder
	for page := 1; page <= total; page++ {
		cls := "hf-paginator__page"
		curAttr := ""
		if page == current {
			cls = "hf-paginator__page hf-paginator__page--active"
			curAttr = ` aria-current="page"`
		}
		pages.WriteString(fmt.Sprintf(`<button type="button" class="%s"%s>%d</button>`, cls, curAttr, page))
	}
	return template.HTML(fmt.Sprintf(
		`<nav class="%s" aria-label="Pagination"><button type="button" class="hf-paginator__btn hf-paginator__prev" aria-label="Previous page"%s>&lsaquo;</button><div class="hf-paginator__pages">%s</div><button type="button" class="hf-paginator__btn hf-paginator__next" aria-label="Next page"%s>&rsaquo;</button></nav>`,
		html.EscapeString(strings.Join(classes, " ")),
		prevDis,
		pages.String(),
		nextDis,
	))
}

// StepItem represents a step in RenderSteps.
type StepItem struct {
	Label     string
	Active    bool
	Completed bool
}

// StepsProps configures RenderSteps.
type StepsProps struct {
	Items     []StepItem
	ClassName string
}

// RenderSteps renders a Steps progress indicator (hf-steps rk-steps).
func RenderSteps(p StepsProps) template.HTML {
	classes := []string{"hf-steps", "rk-steps"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var items strings.Builder
	for i, step := range p.Items {
		itemCls := []string{"hf-steps__item"}
		curAttr := ""
		if step.Active {
			itemCls = append(itemCls, "hf-steps__item--active")
			curAttr = ` aria-current="step"`
		}
		if step.Completed {
			itemCls = append(itemCls, "hf-steps__item--completed")
		}
		items.WriteString(fmt.Sprintf(`<li class="%s"%s><span class="hf-steps__number">%d</span><span class="hf-steps__label">%s</span></li>`, strings.Join(itemCls, " "), curAttr, i+1, html.EscapeString(step.Label)))
	}
	return template.HTML(fmt.Sprintf(`<ol class="%s">%s</ol>`, html.EscapeString(strings.Join(classes, " ")), items.String()))
}

// TabItem represents a tab trigger and panel pair in RenderTabs.
type TabItem struct {
	ID       string
	Label    string
	Content  string
	Active   bool
	Disabled bool
}

// TabsProps configures RenderTabs.
type TabsProps struct {
	Tabs      []TabItem
	ClassName string
}

// RenderTabs renders an accessible Tabs widget (hf-tabs rk-tabs).
func RenderTabs(p TabsProps) template.HTML {
	classes := []string{"hf-tabs", "rk-tabs"}
	if p.ClassName != "" {
		classes = append(classes, p.ClassName)
	}
	var triggers strings.Builder
	var panels strings.Builder
	for _, tab := range p.Tabs {
		safeID := html.EscapeString(tab.ID)
		tabCls := []string{"hf-tabs__tab"}
		ariaSel := "false"
		hiddenAttr := " hidden"
		if tab.Active {
			tabCls = append(tabCls, "hf-tabs__tab--active")
			ariaSel = "true"
			hiddenAttr = ""
		}
		disAttr := ""
		if tab.Disabled {
			tabCls = append(tabCls, "hf-tabs__tab--disabled")
			disAttr = " disabled"
		}
		triggers.WriteString(fmt.Sprintf(`<button type="button" role="tab" id="tab-%s" aria-controls="panel-%s" aria-selected="%s" class="%s"%s>%s</button>`, safeID, safeID, ariaSel, strings.Join(tabCls, " "), disAttr, html.EscapeString(tab.Label)))
		panels.WriteString(fmt.Sprintf(`<div role="tabpanel" id="panel-%s" aria-labelledby="tab-%s" class="hf-tabs__panel"%s>%s</div>`, safeID, safeID, hiddenAttr, html.EscapeString(tab.Content)))
	}
	return template.HTML(fmt.Sprintf(`<div class="%s"><div class="hf-tabs__list" role="tablist">%s</div><div class="hf-tabs__panels">%s</div></div>`, html.EscapeString(strings.Join(classes, " ")), triggers.String(), panels.String()))
}
