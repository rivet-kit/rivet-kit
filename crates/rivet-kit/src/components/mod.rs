//! Server-side HTML component renderers and specifications for all 48 Rivet Kit components.

pub mod data;
pub mod feedback;
pub mod forms;
pub mod layout;
pub mod navigation;
pub mod spec;

pub use data::*;
pub use feedback::*;
pub use forms::*;
pub use layout::*;
pub use navigation::*;
pub use spec::*;

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_all_48_component_specs() {
        assert_eq!(COMPONENTS.len(), 48);
        for item in COMPONENTS.iter() {
            assert!(item.bem.starts_with("hf-"), "{} bem invalid", item.name);
            assert!(item.rk.starts_with("rk-"), "{} rk invalid", item.name);
            let resolved = get_component_spec(item.name).expect("spec must resolve");
            assert_eq!(resolved, item);
            let html =
                render_component(item.name, "div", None, &[], "ok").expect("component must render");
            assert!(html.contains(item.bem));
            assert!(html.contains(item.rk));
            let spec_html =
                render_component_spec(item, "section", Some("extra"), &[("data-k", "v")], "ok");
            assert!(spec_html.contains(item.bem));
            assert!(spec_html.contains(item.rk));
            assert!(spec_html.contains(r#"data-k="v""#));
        }
    }

    #[test]
    fn test_all_48_typed_renderers() {
        // Forms (14)
        assert!(render_button(&ButtonProps {
            label: Some("Click me"),
            severity: Severity::Primary,
            variant: ButtonVariant::Solid,
            size: Size::Medium,
            icon: Some("check"),
            ..Default::default()
        })
        .contains("hf-btn rk-btn"));
        assert!(render_input_text(Some("abc"), Some("Enter"), false, true)
            .contains("hf-inputtext rk-inputtext"));
        assert!(render_input_number(&InputNumberProps {
            name: Some("qty"),
            value: Some(42.0),
            min: Some(0.0),
            max: Some(100.0),
            step: Some(1.0),
            ..Default::default()
        })
        .contains("hf-inputnumber rk-inputnumber"));
        assert!(render_password(&PasswordProps {
            name: Some("pw"),
            toggle_mask: true,
            ..Default::default()
        })
        .contains("hf-password rk-password"));
        assert!(render_textarea(&TextareaProps {
            value: Some("Notes"),
            rows: Some(6),
            ..Default::default()
        })
        .contains("hf-textarea rk-textarea"));
        assert!(render_checkbox(&CheckboxProps {
            name: Some("agree"),
            label: Some("Accept"),
            checked: true,
            ..Default::default()
        })
        .contains("hf-checkbox rk-checkbox"));
        assert!(render_radio_button(&RadioButtonProps {
            name: "plan",
            value: "pro",
            label: Some("Pro"),
            checked: true,
            ..Default::default()
        })
        .contains("hf-radiobutton rk-radiobutton"));
        assert!(render_toggle_switch(&ToggleSwitchProps {
            checked: true,
            aria_label: Some("Dark mode"),
            ..Default::default()
        })
        .contains("hf-toggleswitch rk-toggleswitch"));
        let opts = [
            SelectOption {
                value: "a",
                label: "Alpha",
                selected: true,
                disabled: false,
            },
            SelectOption {
                value: "b",
                label: "Beta",
                selected: false,
                disabled: true,
            },
        ];
        assert!(render_select(&SelectProps {
            name: Some("choice"),
            placeholder: Some("Pick one"),
            options: &opts,
            ..Default::default()
        })
        .contains("hf-select rk-select"));
        assert!(render_multi_select(&MultiSelectProps {
            name: Some("tags"),
            options: &opts,
            ..Default::default()
        })
        .contains("hf-multiselect rk-multiselect"));
        let range_slider = render_slider(&SliderProps {
            value: 20.0,
            range_end: Some(80.0),
            ..Default::default()
        });
        assert!(range_slider.contains("hf-slider rk-slider"));
        assert!(range_slider.contains("--hf-slider-lo:20.0%"));
        assert!(range_slider.contains("--hf-slider-hi:80.0%"));
        assert!(render_slider(&SliderProps {
            value: 50.0,
            ..Default::default()
        })
        .contains("hf-slider__range"));
        assert!(render_rating(&RatingProps {
            value: 4,
            stars: 5,
            readonly: true,
            ..Default::default()
        })
        .contains("hf-rating rk-rating"));
        assert!(render_knob(&KnobProps {
            value: 75.0,
            suffix: Some("%"),
            ..Default::default()
        })
        .contains("hf-knob rk-knob"));
        assert!(render_float_label(&FloatLabelProps {
            input_id: "email",
            label: "Email",
            input_html: r#"<input id="email" />"#,
            ..Default::default()
        })
        .contains("hf-floatlabel rk-floatlabel"));

        // Data (11)
        assert!(render_avatar(&AvatarProps {
            label: Some("RK"),
            circle: true,
            ..Default::default()
        })
        .contains("hf-avatar rk-avatar"));
        assert!(render_chip(&ChipProps {
            label: Some("Filter"),
            icon: Some("check"),
            ..Default::default()
        })
        .contains("hf-chip rk-chip"));
        assert!(render_stats_card("Nodes", "48", Some("+2"), true)
            .contains("hf-stats-card rk-stats-card"));
        assert!(render_hf_icon(&HfIconProps {
            name: "check",
            size: Some(16),
            ..Default::default()
        })
        .contains("hf-icon rk-icon"));
        assert!(render_image(&ImageProps {
            src: "/img.png",
            alt: "Sample",
            preview: true,
            ..Default::default()
        })
        .contains("hf-image rk-image"));
        assert!(render_premium_badge(&PremiumBadgeProps {
            label: Some("Enterprise"),
            ..Default::default()
        })
        .contains("hf-premium-badge rk-premium-badge"));
        assert!(render_column(&ColumnProps {
            field: "name",
            header: "Name",
            ..Default::default()
        })
        .contains("hf-column rk-column"));
        let cols = [
            DataTableColumn {
                field: "name",
                header: "Name",
                sortable: true,
                sort_order: SortOrder::Ascending,
            },
            DataTableColumn {
                field: "role",
                header: "Role",
                sortable: false,
                sort_order: SortOrder::None,
            },
        ];
        let row1: &[&str] = &["Ada", "Admin"];
        let rows: &[&[&str]] = &[row1];
        let table = render_data_table(&DataTableProps {
            columns: &cols,
            rows,
            striped: true,
            caption: Some("Users"),
            ..Default::default()
        });
        assert!(table.contains("hf-datatable rk-datatable"));
        assert!(table.contains(r#"aria-sort="ascending""#));
        assert!(render_data_view(&DataViewProps {
            items: &["One", "Two"],
            layout: DataViewLayout::Grid,
            ..Default::default()
        })
        .contains("hf-dataview rk-dataview"));
        let slides = [CarouselItem {
            title: "Slide 1",
            description: Some("Desc"),
        }];
        assert!(render_carousel(&CarouselProps {
            items: &slides,
            ..Default::default()
        })
        .contains("hf-carousel rk-carousel"));
        let events = [TimelineEvent {
            status: "Shipped",
            date: Some("2026-01-01"),
            description: Some("Done"),
        }];
        assert!(render_timeline(&TimelineProps {
            events: &events,
            horizontal: true,
            ..Default::default()
        })
        .contains("hf-timeline rk-timeline"));

        // Layout (8)
        let acc = [AccordionItem {
            header: "Q1",
            content: "A1",
            expanded: true,
        }];
        assert!(render_accordion(&AccordionProps {
            items: &acc,
            ..Default::default()
        })
        .contains("hf-accordion rk-accordion"));
        assert!(render_card(&CardProps {
            title: Some("Title"),
            content: Some("Body"),
            ..Default::default()
        })
        .contains("hf-card rk-card"));
        assert!(render_dialog(&DialogProps {
            title: "Confirm",
            content: "Proceed?",
            visible: true,
            closable: true,
            ..Default::default()
        })
        .contains("hf-dialog rk-dialog"));
        assert!(render_divider(true, None).contains("hf-divider rk-divider"));
        assert!(render_drawer(&DrawerProps {
            title: "Menu",
            content: "Items",
            position: DrawerPosition::Left,
            visible: true,
            ..Default::default()
        })
        .contains("hf-drawer rk-drawer"));
        assert!(render_fieldset(&FieldsetProps {
            legend: "Profile",
            content: "Fields",
            toggleable: true,
            ..Default::default()
        })
        .contains("hf-fieldset rk-fieldset"));
        assert!(render_panel(Some("Info"), "Body").contains("hf-panel rk-panel"));
        assert!(render_toolbar(&ToolbarProps {
            start: Some("Left"),
            center: Some("Mid"),
            end: Some("Right"),
            ..Default::default()
        })
        .contains("hf-toolbar rk-toolbar"));

        // Feedback (8)
        assert!(render_badge(&BadgeProps {
            value: Some("99+"),
            severity: Severity::Warn,
            size: Size::Large,
            pill: true,
            ..Default::default()
        })
        .contains("hf-badge rk-badge"));
        assert!(render_tag(&TagProps {
            value: Some("v1"),
            rounded: true,
            ..Default::default()
        })
        .contains("hf-tag rk-tag"));
        assert!(render_message("Saved", Severity::Success).contains("hf-message rk-message"));
        assert!(render_inline_message("Note", Severity::Info)
            .contains("hf-inline-message rk-inline-message"));
        assert!(render_toast(&ToastProps {
            summary: "Done",
            detail: Some("Saved"),
            severity: Severity::Success,
            closable: true,
            ..Default::default()
        })
        .contains("hf-toast rk-toast"));
        assert!(render_progress_bar(50, true).contains("hf-progressbar rk-progressbar"));
        assert!(render_progress_spinner(Some(24), Some("Busy")).contains("rk-progress-spinner"));
        assert!(
            render_skeleton(Some("10rem"), Some("2rem"), true).contains("hf-skeleton rk-skeleton")
        );

        // Navigation (7)
        let nav_links = [NavLink {
            label: "Docs",
            href: "/docs",
            active: true,
        }];
        assert!(render_app_navbar(&AppNavbarProps {
            brand: "Rivet",
            links: &nav_links,
            ..Default::default()
        })
        .contains("hf-navbar rk-navbar"));
        let footer_cols = [FooterColumn {
            title: "Links",
            links: &nav_links,
        }];
        assert!(render_app_footer(&AppFooterProps {
            app_name: "Rivet",
            tagline: Some("UI"),
            copyright: Some("2026"),
            columns: &footer_cols,
            ..Default::default()
        })
        .contains("hf-app-footer rk-app-footer"));
        let crumbs = [
            BreadcrumbItem {
                label: "Home",
                href: Some("/"),
            },
            BreadcrumbItem {
                label: "Docs",
                href: None,
            },
        ];
        assert!(render_breadcrumb(&BreadcrumbProps {
            items: &crumbs,
            ..Default::default()
        })
        .contains("hf-breadcrumb rk-breadcrumb"));
        let menu_items = [
            MenuItem {
                label: "Open",
                href: Some("/open"),
                disabled: false,
                separator: false,
            },
            MenuItem {
                separator: true,
                ..Default::default()
            },
        ];
        assert!(render_menu(&MenuProps {
            items: &menu_items,
            ..Default::default()
        })
        .contains("hf-menu rk-menu"));
        assert!(render_paginator(&PaginatorProps {
            current_page: 2,
            total_pages: 5,
            ..Default::default()
        })
        .contains("hf-paginator rk-paginator"));
        let steps = [StepItem {
            label: "Step 1",
            active: true,
            completed: false,
        }];
        assert!(render_steps(&StepsProps {
            items: &steps,
            ..Default::default()
        })
        .contains("hf-steps rk-steps"));
        let tabs = [TabItem {
            id: "one",
            label: "One",
            content: "Body",
            active: true,
            disabled: false,
        }];
        assert!(render_tabs(&TabsProps {
            tabs: &tabs,
            ..Default::default()
        })
        .contains("hf-tabs rk-tabs"));
    }

    #[test]
    fn test_html_escaping_prevents_xss() {
        let payload = r#"<script>alert("xss")</script>"#;
        let attr_payload = r#"x" onclick="evil"#;
        let samples = vec![
            render_button(&ButtonProps {
                label: Some(payload),
                id: Some(attr_payload),
                ..Default::default()
            }),
            render_input_text(Some(payload), Some(payload), false, false),
            render_textarea(&TextareaProps {
                value: Some(payload),
                placeholder: Some(payload),
                ..Default::default()
            }),
            render_checkbox(&CheckboxProps {
                label: Some(payload),
                name: Some(attr_payload),
                ..Default::default()
            }),
            render_message(payload, Severity::Danger),
            render_toast(&ToastProps {
                summary: payload,
                detail: Some(payload),
                ..Default::default()
            }),
            render_card(&CardProps {
                title: Some(payload),
                content: Some(payload),
                ..Default::default()
            }),
            render_dialog(&DialogProps {
                title: payload,
                content: payload,
                visible: true,
                ..Default::default()
            }),
            render_drawer(&DrawerProps {
                title: payload,
                content: payload,
                visible: true,
                ..Default::default()
            }),
            render_divider(false, Some(attr_payload)),
            render_skeleton(Some(attr_payload), Some(attr_payload), false),
            render_app_navbar(&AppNavbarProps {
                brand: payload,
                ..Default::default()
            }),
            render_app_footer(&AppFooterProps {
                app_name: payload,
                copyright: Some(payload),
                ..Default::default()
            }),
        ];
        for html in samples {
            assert!(!html.contains("<script>"), "unescaped script in: {}", html);
            assert!(
                !html.contains(r#"onclick="evil""#),
                "unescaped attribute in: {}",
                html
            );
        }
    }
}
