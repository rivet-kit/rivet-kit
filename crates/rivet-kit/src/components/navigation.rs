//! Navigation, chrome, pagination, and step indicator component renderers.

use crate::escape::escape_html;

/// Navigation link item shared by [`render_app_navbar`] and [`render_app_footer`].
#[derive(Debug, Clone, Default)]
pub struct NavLink<'a> {
    /// Visible link text.
    pub label: &'a str,
    /// Link destination URL.
    pub href: &'a str,
    /// Marks the link as the current page when `true`.
    pub active: bool,
}

/// Properties for [`render_app_navbar`].
#[derive(Debug, Clone, Default)]
pub struct AppNavbarProps<'a> {
    /// Application or brand name.
    pub brand: &'a str,
    /// Optional brand link URL (defaults to `"/"`).
    pub brand_href: Option<&'a str>,
    /// Primary navigation links.
    pub links: &'a [NavLink<'a>],
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an `AppNavbar` header (`hf-navbar rk-navbar`).
pub fn render_app_navbar(props: &AppNavbarProps) -> String {
    let mut classes = vec!["hf-navbar", "rk-navbar"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut links_html = String::new();
    for link in props.links {
        let cls = if link.active {
            "hf-navbar__link hf-navbar__link--active"
        } else {
            "hf-navbar__link"
        };
        let current = if link.active {
            r#" aria-current="page""#
        } else {
            ""
        };
        links_html.push_str(&format!(
            r#"<a class="{}" href="{}"{}>{}</a>"#,
            cls,
            escape_html(link.href),
            current,
            escape_html(link.label)
        ));
    }
    format!(
        r#"<header class="{}"><div class="hf-navbar__inner"><a class="hf-navbar__brand" href="{}"><span class="hf-navbar__brand-text">{}</span></a><nav class="hf-navbar__nav" aria-label="Primary"><div class="hf-navbar__links">{}</div></nav></div></header>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.brand_href.unwrap_or("/")),
        escape_html(props.brand),
        links_html
    )
}

/// Column of links inside [`render_app_footer`].
#[derive(Debug, Clone, Default)]
pub struct FooterColumn<'a> {
    /// Column heading text.
    pub title: &'a str,
    /// Links listed under this column.
    pub links: &'a [NavLink<'a>],
}

/// Properties for [`render_app_footer`].
#[derive(Debug, Clone, Default)]
pub struct AppFooterProps<'a> {
    /// Application or brand name.
    pub app_name: &'a str,
    /// Optional brand tagline.
    pub tagline: Option<&'a str>,
    /// Optional copyright notice.
    pub copyright: Option<&'a str>,
    /// Link columns displayed in the footer.
    pub columns: &'a [FooterColumn<'a>],
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an `AppFooter` landmark (`hf-app-footer rk-app-footer`).
pub fn render_app_footer(props: &AppFooterProps) -> String {
    let mut classes = vec!["hf-footer", "hf-app-footer", "rk-app-footer"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let tagline_html = props
        .tagline
        .map(|t| format!(r#"<p class="hf-footer__tagline">{}</p>"#, escape_html(t)))
        .unwrap_or_default();
    let mut cols_html = String::new();
    for col in props.columns {
        let mut links_html = String::new();
        for link in col.links {
            links_html.push_str(&format!(
                r#"<a class="hf-footer__link" href="{}">{}</a>"#,
                escape_html(link.href),
                escape_html(link.label)
            ));
        }
        cols_html.push_str(&format!(
            r#"<div class="hf-footer__column"><div class="hf-footer__column-title">{}</div><div class="hf-footer__links">{}</div></div>"#,
            escape_html(col.title),
            links_html
        ));
    }
    let copy_html = props
        .copyright
        .map(|c| format!(r#"<div class="hf-footer__bottom"><span class="hf-footer__copyright">{}</span></div>"#, escape_html(c)))
        .unwrap_or_default();
    format!(
        r#"<footer class="{}"><div class="hf-footer__inner"><div class="hf-footer__brand-col"><div class="hf-footer__app-name">{}</div>{}</div><div class="hf-footer__columns">{}</div></div>{}</footer>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.app_name),
        tagline_html,
        cols_html,
        copy_html
    )
}

/// Single trail entry for [`render_breadcrumb`].
#[derive(Debug, Clone, Default)]
pub struct BreadcrumbItem<'a> {
    /// Visible breadcrumb label.
    pub label: &'a str,
    /// Optional destination URL (omit for the current page).
    pub href: Option<&'a str>,
}

/// Properties for [`render_breadcrumb`].
#[derive(Debug, Clone, Default)]
pub struct BreadcrumbProps<'a> {
    /// Ordered breadcrumb trail items.
    pub items: &'a [BreadcrumbItem<'a>],
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Breadcrumb` navigation trail (`hf-breadcrumb rk-breadcrumb`).
pub fn render_breadcrumb(props: &BreadcrumbProps) -> String {
    let mut classes = vec!["hf-breadcrumb", "rk-breadcrumb"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut list_html = String::new();
    let len = props.items.len();
    for (idx, item) in props.items.iter().enumerate() {
        if idx > 0 {
            list_html.push_str(r#"<li class="hf-breadcrumb__separator" aria-hidden="true">/</li>"#);
        }
        let is_last = idx + 1 == len;
        let inner = match item.href {
            Some(href) if !is_last => format!(
                r#"<a class="hf-breadcrumb__link" href="{}">{}</a>"#,
                escape_html(href),
                escape_html(item.label)
            ),
            _ => format!(
                r#"<span class="hf-breadcrumb__label" aria-current="page">{}</span>"#,
                escape_html(item.label)
            ),
        };
        list_html.push_str(&format!(
            r#"<li class="hf-breadcrumb__item">{}</li>"#,
            inner
        ));
    }
    format!(
        r#"<nav class="{}" aria-label="Breadcrumb"><ol>{}</ol></nav>"#,
        escape_html(&classes.join(" ")),
        list_html
    )
}

/// Item entry for [`render_menu`].
#[derive(Debug, Clone, Default)]
pub struct MenuItem<'a> {
    /// Visible item text.
    pub label: &'a str,
    /// Optional destination URL.
    pub href: Option<&'a str>,
    /// Disables the menu item when `true`.
    pub disabled: bool,
    /// Renders a visual divider separator instead of an item when `true`.
    pub separator: bool,
}

/// Properties for [`render_menu`].
#[derive(Debug, Clone, Default)]
pub struct MenuProps<'a> {
    /// Ordered menu items.
    pub items: &'a [MenuItem<'a>],
    /// Optional accessible menu label.
    pub aria_label: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Menu` list (`hf-menu rk-menu`).
pub fn render_menu(props: &MenuProps) -> String {
    let mut classes = vec!["hf-menu", "rk-menu"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let aria = props
        .aria_label
        .map(|a| format!(r#" aria-label="{}""#, escape_html(a)))
        .unwrap_or_default();
    let mut items_html = String::new();
    for item in props.items {
        if item.separator {
            items_html.push_str(r#"<li class="hf-menu__separator" role="separator"></li>"#);
            continue;
        }
        let item_cls = if item.disabled {
            "hf-menu__item hf-menu__item--disabled"
        } else {
            "hf-menu__item"
        };
        let dis_attr = if item.disabled {
            r#" aria-disabled="true""#
        } else {
            ""
        };
        let inner = match item.href {
            Some(href) if !item.disabled => format!(
                r#"<a class="hf-menu__link" href="{}"><span class="hf-menu__label">{}</span></a>"#,
                escape_html(href),
                escape_html(item.label)
            ),
            _ => format!(
                r#"<span class="hf-menu__label">{}</span>"#,
                escape_html(item.label)
            ),
        };
        items_html.push_str(&format!(
            r#"<li class="{}" role="menuitem"{}>{}</li>"#,
            item_cls, dis_attr, inner
        ));
    }
    format!(
        r#"<ul class="{}" role="menu"{}>{}</ul>"#,
        escape_html(&classes.join(" ")),
        aria,
        items_html
    )
}

/// Properties for [`render_paginator`].
#[derive(Debug, Clone)]
pub struct PaginatorProps<'a> {
    /// Active 1-based page number.
    pub current_page: usize,
    /// Total number of pages (clamped to at least `1`).
    pub total_pages: usize,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

impl Default for PaginatorProps<'_> {
    fn default() -> Self {
        Self {
            current_page: 1,
            total_pages: 1,
            class_name: None,
        }
    }
}

/// Renders a `Paginator` navigation bar (`hf-paginator rk-paginator`).
pub fn render_paginator(props: &PaginatorProps) -> String {
    let mut classes = vec!["hf-paginator", "rk-paginator"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let total = props.total_pages.max(1);
    let current = props.current_page.clamp(1, total);
    let prev_dis = if current <= 1 { " disabled" } else { "" };
    let next_dis = if current >= total { " disabled" } else { "" };
    let mut pages_html = String::new();
    for p in 1..=total {
        let cls = if p == current {
            "hf-paginator__page hf-paginator__page--active"
        } else {
            "hf-paginator__page"
        };
        let cur_attr = if p == current {
            r#" aria-current="page""#
        } else {
            ""
        };
        pages_html.push_str(&format!(
            r#"<button type="button" class="{}"{}>{}</button>"#,
            cls, cur_attr, p
        ));
    }
    format!(
        r#"<nav class="{}" aria-label="Pagination"><button type="button" class="hf-paginator__btn hf-paginator__prev" aria-label="Previous page"{}>&lsaquo;</button><div class="hf-paginator__pages">{}</div><button type="button" class="hf-paginator__btn hf-paginator__next" aria-label="Next page"{}>&rsaquo;</button></nav>"#,
        escape_html(&classes.join(" ")),
        prev_dis,
        pages_html,
        next_dis
    )
}

/// Step item for [`render_steps`].
#[derive(Debug, Clone, Default)]
pub struct StepItem<'a> {
    /// Step label text.
    pub label: &'a str,
    /// Marks the step as active.
    pub active: bool,
    /// Marks the step as completed.
    pub completed: bool,
}

/// Properties for [`render_steps`].
#[derive(Debug, Clone, Default)]
pub struct StepsProps<'a> {
    /// Ordered wizard steps.
    pub items: &'a [StepItem<'a>],
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Steps` progress indicator (`hf-steps rk-steps`).
pub fn render_steps(props: &StepsProps) -> String {
    let mut classes = vec!["hf-steps", "rk-steps"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut items_html = String::new();
    for (idx, step) in props.items.iter().enumerate() {
        let mut item_cls = vec!["hf-steps__item"];
        if step.active {
            item_cls.push("hf-steps__item--active");
        }
        if step.completed {
            item_cls.push("hf-steps__item--completed");
        }
        let cur_attr = if step.active {
            r#" aria-current="step""#
        } else {
            ""
        };
        items_html.push_str(&format!(
            r#"<li class="{}"{}><span class="hf-steps__number">{}</span><span class="hf-steps__label">{}</span></li>"#,
            item_cls.join(" "),
            cur_attr,
            idx + 1,
            escape_html(step.label)
        ));
    }
    format!(
        r#"<ol class="{}">{}</ol>"#,
        escape_html(&classes.join(" ")),
        items_html
    )
}

/// Tab entry for [`render_tabs`].
#[derive(Debug, Clone, Default)]
pub struct TabItem<'a> {
    /// Unique tab identifier suffix.
    pub id: &'a str,
    /// Visible tab trigger label.
    pub label: &'a str,
    /// Tab panel body content.
    pub content: &'a str,
    /// Whether this tab is currently active.
    pub active: bool,
    /// Disables the tab trigger when `true`.
    pub disabled: bool,
}

/// Properties for [`render_tabs`].
#[derive(Debug, Clone, Default)]
pub struct TabsProps<'a> {
    /// Tab entries and panels.
    pub tabs: &'a [TabItem<'a>],
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an accessible `Tabs` widget (`hf-tabs rk-tabs`).
pub fn render_tabs(props: &TabsProps) -> String {
    let mut classes = vec!["hf-tabs", "rk-tabs"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut triggers = String::new();
    let mut panels = String::new();
    for tab in props.tabs {
        let safe_id = escape_html(tab.id);
        let mut tab_cls = vec!["hf-tabs__tab"];
        if tab.active {
            tab_cls.push("hf-tabs__tab--active");
        }
        if tab.disabled {
            tab_cls.push("hf-tabs__tab--disabled");
        }
        let dis_attr = if tab.disabled { " disabled" } else { "" };
        triggers.push_str(&format!(
            r#"<button type="button" role="tab" id="tab-{}" aria-controls="panel-{}" aria-selected="{}" class="{}"{}>{}</button>"#,
            safe_id,
            safe_id,
            if tab.active { "true" } else { "false" },
            tab_cls.join(" "),
            dis_attr,
            escape_html(tab.label)
        ));
        let hidden_attr = if tab.active { "" } else { " hidden" };
        panels.push_str(&format!(
            r#"<div role="tabpanel" id="panel-{}" aria-labelledby="tab-{}" class="hf-tabs__panel"{}>{}</div>"#,
            safe_id,
            safe_id,
            hidden_attr,
            escape_html(tab.content)
        ));
    }
    format!(
        r#"<div class="{}"><div class="hf-tabs__list" role="tablist">{}</div><div class="hf-tabs__panels">{}</div></div>"#,
        escape_html(&classes.join(" ")),
        triggers,
        panels
    )
}
