//! Data display, media, and tabular component renderers.

use crate::components::spec::Size;
use crate::escape::escape_html;
use crate::icons::render_svg;

/// Properties for [`render_avatar`].
#[derive(Debug, Clone, Default)]
pub struct AvatarProps<'a> {
    /// Fallback initials or image `alt` text.
    pub label: Option<&'a str>,
    /// Optional avatar image URL.
    pub image: Option<&'a str>,
    /// Avatar size scale.
    pub size: Size,
    /// Renders a circular avatar when `true`, or square when `false`.
    pub circle: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an `Avatar` component (`hf-avatar rk-avatar`).
pub fn render_avatar(props: &AvatarProps) -> String {
    let shape_class = if props.circle {
        "hf-avatar--circle"
    } else {
        "hf-avatar--square"
    };
    let mut classes = vec![
        "hf-avatar",
        "rk-avatar",
        props.size.as_avatar_class(),
        shape_class,
    ];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let inner = match props.image {
        Some(src) => format!(
            r#"<img src="{}" alt="{}" />"#,
            escape_html(src),
            escape_html(props.label.unwrap_or_default())
        ),
        None => format!(
            r#"<span>{}</span>"#,
            escape_html(props.label.unwrap_or_default())
        ),
    };
    format!(
        r#"<div class="{}">{}</div>"#,
        escape_html(&classes.join(" ")),
        inner
    )
}

/// Properties for [`render_chip`].
#[derive(Debug, Clone, Default)]
pub struct ChipProps<'a> {
    /// Text label displayed inside the chip.
    pub label: Option<&'a str>,
    /// Optional leading icon glyph name from [`crate::icons::ICONS`].
    pub icon: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Chip` component (`hf-chip rk-chip`).
pub fn render_chip(props: &ChipProps) -> String {
    let mut classes = vec!["hf-chip", "rk-chip"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let icon_html = match props.icon {
        Some(name) => render_svg(name, Some(14), None).unwrap_or_default(),
        None => String::new(),
    };
    let label_html = match props.label {
        Some(lbl) => format!(
            r#"<span class="hf-chip__label rk-chip__label">{}</span>"#,
            escape_html(lbl)
        ),
        None => String::new(),
    };
    format!(
        r#"<span class="{}">{}{}</span>"#,
        escape_html(&classes.join(" ")),
        icon_html,
        label_html
    )
}

/// Renders a `StatsCard` metric tile (`hf-stats-card rk-stats-card`).
pub fn render_stats_card(label: &str, value: &str, help: Option<&str>, highlight: bool) -> String {
    let mut classes = vec!["hf-stats-card", "rk-stats-card"];
    if highlight {
        classes.push("hf-stats-card--highlight rk-stats-card--highlight");
    }
    let help_html = help
        .map(|h| {
            format!(
                r#"<div class="hf-stats-card__help rk-stats-card__help">{}</div>"#,
                escape_html(h)
            )
        })
        .unwrap_or_default();
    format!(
        r#"<div class="{}"><div class="hf-stats-card__header rk-stats-card__header"><span class="hf-stats-card__label rk-stats-card__label">{}</span></div><div class="hf-stats-card__value rk-stats-card__value">{}</div>{}</div>"#,
        classes.join(" "),
        escape_html(label),
        escape_html(value),
        help_html
    )
}

/// Properties for [`render_hf_icon`].
#[derive(Debug, Clone, Default)]
pub struct HfIconProps<'a> {
    /// Icon glyph name from [`crate::icons::ICONS`].
    pub name: &'a str,
    /// Optional pixel size (defaults to glyph default `20`).
    pub size: Option<u32>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an `HfIcon` SVG element (`hf-icon rk-icon`), falling back to the
/// `"fallback"` glyph if the requested name does not exist.
pub fn render_hf_icon(props: &HfIconProps) -> String {
    render_svg(props.name, props.size, props.class_name)
        .or_else(|| render_svg("fallback", props.size, props.class_name))
        .unwrap_or_default()
}

/// Properties for [`render_image`].
#[derive(Debug, Clone, Default)]
pub struct ImageProps<'a> {
    /// Image source URL.
    pub src: &'a str,
    /// Accessible alternative text.
    pub alt: &'a str,
    /// Optional image width attribute.
    pub width: Option<&'a str>,
    /// Optional image height attribute.
    pub height: Option<&'a str>,
    /// Enables preview affordance class when `true`.
    pub preview: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an `Image` component (`hf-image rk-image`).
pub fn render_image(props: &ImageProps) -> String {
    let mut classes = vec!["hf-image", "rk-image"];
    if props.preview {
        classes.push("hf-image--previewable");
    }
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let w_attr = props
        .width
        .map(|w| format!(r#" width="{}""#, escape_html(w)))
        .unwrap_or_default();
    let h_attr = props
        .height
        .map(|h| format!(r#" height="{}""#, escape_html(h)))
        .unwrap_or_default();
    format!(
        r#"<span class="{}"><img class="hf-image__img" src="{}" alt="{}"{}{} /></span>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.src),
        escape_html(props.alt),
        w_attr,
        h_attr
    )
}

/// Properties for [`render_premium_badge`].
#[derive(Debug, Clone, Default)]
pub struct PremiumBadgeProps<'a> {
    /// Badge label text (defaults to `"Pro"`).
    pub label: Option<&'a str>,
    /// Optional icon glyph name (defaults to `"crown"`).
    pub icon: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `PremiumBadge` component (`hf-premium-badge rk-premium-badge`).
pub fn render_premium_badge(props: &PremiumBadgeProps) -> String {
    let mut classes = vec!["hf-premium-badge", "rk-premium-badge"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let icon_html = render_svg(
        props.icon.unwrap_or("crown"),
        Some(14),
        Some("hf-premium-badge__icon"),
    )
    .unwrap_or_default();
    let label = escape_html(props.label.unwrap_or("Pro"));
    format!(
        r#"<span class="{}">{}<span class="hf-premium-badge__label">{}</span></span>"#,
        escape_html(&classes.join(" ")),
        icon_html,
        label
    )
}

/// Sort direction for [`DataTableColumn`].
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum SortOrder {
    /// Column is not currently sorted.
    #[default]
    None,
    /// Ascending sort order (`aria-sort="ascending"`).
    Ascending,
    /// Descending sort order (`aria-sort="descending"`).
    Descending,
}

impl SortOrder {
    /// Returns the ARIA `aria-sort` attribute value.
    pub fn as_aria_sort(&self) -> &'static str {
        match self {
            Self::None => "none",
            Self::Ascending => "ascending",
            Self::Descending => "descending",
        }
    }
}

/// Column definition for [`render_column`] and [`render_data_table`].
#[derive(Debug, Clone, Default)]
pub struct DataTableColumn<'a> {
    /// Field identifier for the column.
    pub field: &'a str,
    /// Header label displayed in `<th>`.
    pub header: &'a str,
    /// Enables a sortable header button when `true`.
    pub sortable: bool,
    /// Active sort direction for this column.
    pub sort_order: SortOrder,
}

/// Properties for [`render_column`].
#[derive(Debug, Clone, Default)]
pub struct ColumnProps<'a> {
    /// Field identifier.
    pub field: &'a str,
    /// Column header label.
    pub header: &'a str,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a standalone `Column` header cell (`hf-column rk-column`).
pub fn render_column(props: &ColumnProps) -> String {
    let mut classes = vec!["hf-column", "rk-column"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    format!(
        r#"<th scope="col" class="{}" data-field="{}">{}</th>"#,
        escape_html(&classes.join(" ")),
        escape_html(props.field),
        escape_html(props.header)
    )
}

/// Properties for [`render_data_table`].
#[derive(Debug, Clone, Default)]
pub struct DataTableProps<'a> {
    /// Table column definitions.
    pub columns: &'a [DataTableColumn<'a>],
    /// Table rows, each containing cell strings aligned with `columns`.
    pub rows: &'a [&'a [&'a str]],
    /// Applies alternating row striping when `true`.
    pub striped: bool,
    /// Optional empty-state message shown when `rows` is empty.
    pub empty_message: Option<&'a str>,
    /// Optional accessible table caption.
    pub caption: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders an accessible `DataTable` component (`hf-datatable rk-datatable`).
pub fn render_data_table(props: &DataTableProps) -> String {
    let mut wrap_classes = vec!["hf-data-table-wrap", "hf-datatable", "rk-datatable"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            wrap_classes.push(extra);
        }
    }
    let table_class = if props.striped {
        "hf-data-table hf-data-table--striped"
    } else {
        "hf-data-table"
    };
    let caption_html = props
        .caption
        .map(|c| format!(r#"<caption>{}</caption>"#, escape_html(c)))
        .unwrap_or_default();

    let mut head_cells = String::new();
    for col in props.columns {
        if col.sortable {
            head_cells.push_str(&format!(
                r#"<th scope="col" class="hf-data-table__th--sortable" aria-sort="{}" data-field="{}"><button type="button" class="hf-data-table__sort-btn">{}</button></th>"#,
                col.sort_order.as_aria_sort(),
                escape_html(col.field),
                escape_html(col.header)
            ));
        } else {
            head_cells.push_str(&format!(
                r#"<th scope="col" data-field="{}">{}</th>"#,
                escape_html(col.field),
                escape_html(col.header)
            ));
        }
    }

    let mut body_rows = String::new();
    if props.rows.is_empty() {
        let span = props.columns.len().max(1);
        let empty_text = escape_html(props.empty_message.unwrap_or("No records found"));
        body_rows.push_str(&format!(
            r#"<tr class="hf-data-table__empty-row"><td colspan="{}">{}</td></tr>"#,
            span, empty_text
        ));
    } else {
        for row in props.rows {
            body_rows.push_str("<tr>");
            for cell in *row {
                body_rows.push_str(&format!(r#"<td>{}</td>"#, escape_html(cell)));
            }
            body_rows.push_str("</tr>");
        }
    }

    format!(
        r#"<div class="{}"><table class="{}">{}<thead><tr>{}</tr></thead><tbody>{}</tbody></table></div>"#,
        escape_html(&wrap_classes.join(" ")),
        table_class,
        caption_html,
        head_cells,
        body_rows
    )
}

/// Layout mode for [`render_data_view`].
#[derive(Debug, Clone, Copy, PartialEq, Eq, Default)]
pub enum DataViewLayout {
    /// Vertical stacked list layout.
    #[default]
    List,
    /// Multi-column grid layout.
    Grid,
}

/// Properties for [`render_data_view`].
#[derive(Debug, Clone, Default)]
pub struct DataViewProps<'a> {
    /// Item text entries rendered inside the data view.
    pub items: &'a [&'a str],
    /// List or grid display layout.
    pub layout: DataViewLayout,
    /// Optional empty-state text.
    pub empty_message: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `DataView` collection container (`hf-dataview rk-dataview`).
pub fn render_data_view(props: &DataViewProps) -> String {
    let layout_cls = match props.layout {
        DataViewLayout::List => "hf-dataview--list",
        DataViewLayout::Grid => "hf-dataview--grid",
    };
    let mut classes = vec!["hf-dataview", "rk-dataview", layout_cls];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut inner = String::new();
    if props.items.is_empty() {
        inner.push_str(&format!(
            r#"<div class="hf-dataview__item">{}</div>"#,
            escape_html(props.empty_message.unwrap_or("No items"))
        ));
    } else {
        for item in props.items {
            inner.push_str(&format!(
                r#"<div class="hf-dataview__item">{}</div>"#,
                escape_html(item)
            ));
        }
    }
    format!(
        r#"<div class="{}">{}</div>"#,
        escape_html(&classes.join(" ")),
        inner
    )
}

/// Slide item for [`render_carousel`].
#[derive(Debug, Clone, Default)]
pub struct CarouselItem<'a> {
    /// Slide title.
    pub title: &'a str,
    /// Optional slide description text.
    pub description: Option<&'a str>,
}

/// Properties for [`render_carousel`].
#[derive(Debug, Clone, Default)]
pub struct CarouselProps<'a> {
    /// Carousel slides.
    pub items: &'a [CarouselItem<'a>],
    /// Accessible carousel label.
    pub aria_label: Option<&'a str>,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Carousel` component (`hf-carousel rk-carousel`).
pub fn render_carousel(props: &CarouselProps) -> String {
    let mut classes = vec!["hf-carousel", "rk-carousel"];
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let aria = escape_html(props.aria_label.unwrap_or("Carousel"));
    let mut slides = String::new();
    for item in props.items {
        let desc = item
            .description
            .map(|d| format!(r#"<p>{}</p>"#, escape_html(d)))
            .unwrap_or_default();
        slides.push_str(&format!(
            r#"<div class="hf-carousel__item"><strong>{}</strong>{}</div>"#,
            escape_html(item.title),
            desc
        ));
    }
    format!(
        r#"<div class="{}" role="region" aria-roledescription="carousel" aria-label="{}"><div class="hf-carousel__content"><button type="button" class="hf-carousel__prev" aria-label="Previous slide">&lsaquo;</button><div class="hf-carousel__items">{}</div><button type="button" class="hf-carousel__next" aria-label="Next slide">&rsaquo;</button></div></div>"#,
        escape_html(&classes.join(" ")),
        aria,
        slides
    )
}

/// Event entry for [`render_timeline`].
#[derive(Debug, Clone, Default)]
pub struct TimelineEvent<'a> {
    /// Status or heading text for the event.
    pub status: &'a str,
    /// Optional timestamp or date string.
    pub date: Option<&'a str>,
    /// Optional event description.
    pub description: Option<&'a str>,
}

/// Properties for [`render_timeline`].
#[derive(Debug, Clone, Default)]
pub struct TimelineProps<'a> {
    /// Ordered sequence of timeline events.
    pub events: &'a [TimelineEvent<'a>],
    /// Renders horizontally when `true`, vertically when `false`.
    pub horizontal: bool,
    /// Optional additional CSS classes.
    pub class_name: Option<&'a str>,
}

/// Renders a `Timeline` component (`hf-timeline rk-timeline`).
pub fn render_timeline(props: &TimelineProps) -> String {
    let mut classes = vec!["hf-timeline", "rk-timeline"];
    if props.horizontal {
        classes.push("hf-timeline--horizontal");
    }
    if let Some(extra) = props.class_name {
        if !extra.is_empty() {
            classes.push(extra);
        }
    }
    let mut items = String::new();
    for event in props.events {
        let date_html = event
            .date
            .map(|d| format!(r#"<div class="hf-timeline__date">{}</div>"#, escape_html(d)))
            .unwrap_or_default();
        let desc_html = event
            .description
            .map(|d| format!(r#"<div class="hf-timeline__desc">{}</div>"#, escape_html(d)))
            .unwrap_or_default();
        items.push_str(&format!(
            r#"<div class="hf-timeline__event"><div class="hf-timeline__marker"><span class="hf-timeline__marker-dot"></span><span class="hf-timeline__connector"></span></div><div class="hf-timeline__content"><div class="hf-timeline__status">{}</div>{}{}</div></div>"#,
            escape_html(event.status),
            date_html,
            desc_html
        ));
    }
    format!(
        r#"<div class="{}">{}</div>"#,
        escape_html(&classes.join(" ")),
        items
    )
}
