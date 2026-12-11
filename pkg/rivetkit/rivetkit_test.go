package rivetkit_test

import (
	"html/template"
	"strings"
	"testing"

	"github.com/rivet-kit/rivet-kit/pkg/rivetkit"
)

func floatPtr(v float64) *float64 { return &v }

func TestTokensAndAssets(t *testing.T) {
	if rivetkit.ColorPrimary500 != "#3a9153" {
		t.Fatalf("expected Primary500 to be #3a9153, got %s", rivetkit.ColorPrimary500)
	}
	if rivetkit.ColorSurfaceLight != "#ffffff" {
		t.Fatalf("expected SurfaceLight to be #ffffff, got %s", rivetkit.ColorSurfaceLight)
	}
	css := rivetkit.GetEmbeddedCSS()
	if !strings.Contains(css, ".hf-btn") {
		t.Fatal("expected embedded CSS to contain .hf-btn")
	}
	if !strings.Contains(css, "--color-forest-500") {
		t.Fatal("expected embedded CSS to contain theme variables")
	}
}

func TestIcons(t *testing.T) {
	glyph, ok := rivetkit.GetGlyph("check")
	if !ok || glyph.Name != "check" {
		t.Fatalf("expected check glyph, got %+v (ok=%v)", glyph, ok)
	}
	if _, ok := rivetkit.GetGlyph("nonexistent"); ok {
		t.Fatal("expected nonexistent glyph to return false")
	}
	if got := rivetkit.RenderSVG("nonexistent", 16, ""); got != "" {
		t.Fatalf("expected empty SVG for unknown icon, got %q", got)
	}
	svgDefault := string(rivetkit.RenderSVG("check", 0, ""))
	if !strings.Contains(svgDefault, `width="20"`) {
		t.Fatalf("expected default size 20, got %s", svgDefault)
	}
	svg := string(rivetkit.RenderSVG("check", 18, "custom-class"))
	if !strings.Contains(svg, `width="18"`) || !strings.Contains(svg, "hf-icon rk-icon custom-class") {
		t.Fatalf("unexpected svg output: %s", svg)
	}
}

func TestSpecAndEnums(t *testing.T) {
	if len(rivetkit.Components) != 48 {
		t.Fatalf("expected 48 components, got %d", len(rivetkit.Components))
	}
	for _, spec := range rivetkit.Components {
		resolved, ok := rivetkit.GetComponentSpec(spec.Name)
		if !ok || resolved != spec {
			t.Fatalf("spec mismatch for %s", spec.Name)
		}
		if cls := rivetkit.ComponentClasses(spec.Name, " extra "); !strings.HasSuffix(cls, " extra") {
			t.Fatalf("unexpected classes for %s: %s", spec.Name, cls)
		}
		html := string(rivetkit.RenderComponent(spec.Name, "", "", "ok"))
		if !strings.Contains(html, spec.Bem) || !strings.Contains(html, spec.Rk) || !strings.HasPrefix(html, "<div ") {
			t.Fatalf("unexpected RenderComponent output for %s: %s", spec.Name, html)
		}
	}
	if _, ok := rivetkit.GetComponentSpec("Unknown"); ok {
		t.Fatal("expected unknown component spec to return false")
	}
	if cls := rivetkit.ComponentClasses("Unknown", " foo "); cls != "foo" {
		t.Fatalf("expected trimmed fallback class, got %q", cls)
	}

	// Exercise all enum helper branches.
	for _, v := range []rivetkit.ButtonVariant{
		rivetkit.VariantSolid, rivetkit.VariantOutlined, rivetkit.VariantGhost, rivetkit.VariantLink, rivetkit.VariantText, "",
	} {
		if !strings.HasPrefix(v.Class(), "hf-btn--") {
			t.Fatalf("unexpected button variant class: %s", v.Class())
		}
	}
	for _, sev := range []rivetkit.Severity{
		"", rivetkit.SeverityPrimary, rivetkit.SeveritySecondary, rivetkit.SeveritySuccess,
		rivetkit.SeverityInfo, rivetkit.SeverityWarn, rivetkit.SeverityDanger, rivetkit.SeverityContrast,
	} {
		if !strings.HasPrefix(sev.BtnClass(), "hf-btn--") ||
			!strings.HasPrefix(sev.BadgeClass(), "hf-badge--") ||
			!strings.HasPrefix(sev.TagClass(), "hf-tag--") ||
			!strings.HasPrefix(sev.MessageClass(), "hf-message--") ||
			!strings.HasPrefix(sev.ToastClass(), "hf-toast-item--") {
			t.Fatalf("unexpected severity classes for %q", sev)
		}
	}
	for _, sz := range []rivetkit.Size{"", rivetkit.SizeSmall, rivetkit.SizeMedium, rivetkit.SizeLarge} {
		if !strings.HasPrefix(sz.BtnClass(), "hf-btn--") ||
			!strings.HasPrefix(sz.BadgeClass(), "hf-badge--") ||
			!strings.HasPrefix(sz.AvatarClass(), "hf-avatar--") {
			t.Fatalf("unexpected size classes for %q", sz)
		}
	}
	for _, pos := range []rivetkit.DrawerPosition{"", rivetkit.DrawerLeft, rivetkit.DrawerRight, rivetkit.DrawerTop, rivetkit.DrawerBottom} {
		if !strings.HasPrefix(pos.Class(), "hf-drawer--") {
			t.Fatalf("unexpected drawer position class: %s", pos.Class())
		}
	}
}

func TestAll48TypedRenderers(t *testing.T) {
	opts := []rivetkit.SelectOption{
		{Value: "a", Label: "Alpha", Selected: true},
		{Value: "b", Label: "Beta", Disabled: true},
	}

	checks := []struct {
		name string
		html template.HTML
		want []string
	}{
		// Forms (14)
		{
			"Button",
			rivetkit.RenderButton(rivetkit.ButtonProps{
				Label: "Submit", Variant: rivetkit.VariantSolid, Severity: rivetkit.SeverityPrimary,
				Size: rivetkit.SizeMedium, Icon: "check", Disabled: true, ClassName: "btn-x", ID: "submit-btn",
			}),
			[]string{"hf-btn rk-btn", "hf-btn--solid", "disabled", `id="submit-btn"`, "<svg"},
		},
		{
			"InputText",
			rivetkit.RenderInputText("abc", "Enter", true, true),
			[]string{"hf-inputtext rk-inputtext", "hf-input--invalid", "disabled", `value="abc"`, `placeholder="Enter"`},
		},
		{
			"InputNumber",
			rivetkit.RenderInputNumber(rivetkit.InputNumberProps{
				Name: "qty", Value: floatPtr(42), Min: floatPtr(0), Max: floatPtr(100), Step: floatPtr(1),
				Placeholder: "0", Disabled: true, Invalid: true, ClassName: "num-x",
			}),
			[]string{"hf-inputnumber rk-inputnumber", `name="qty"`, `value="42"`, `min="0"`, `max="100"`, `step="1"`, `aria-invalid="true"`, "disabled"},
		},
		{
			"Password",
			rivetkit.RenderPassword(rivetkit.PasswordProps{
				Name: "pw", Placeholder: "Secret", ToggleMask: true, Disabled: true, Invalid: true, ClassName: "pw-x",
			}),
			[]string{"hf-password rk-password", "hf-password__toggle", "hf-input--invalid", "disabled"},
		},
		{
			"Textarea",
			rivetkit.RenderTextarea(rivetkit.TextareaProps{
				Name: "bio", Value: "Hello", Placeholder: "Write", Rows: 0, Disabled: true, Invalid: true, ClassName: "ta-x",
			}),
			[]string{"hf-textarea rk-textarea", `rows="4"`, "Hello", "disabled", `aria-invalid="true"`},
		},
		{
			"Checkbox",
			rivetkit.RenderCheckbox(rivetkit.CheckboxProps{
				Name: "ok", Label: "Accept", Checked: true, Disabled: true, ClassName: "cb-x",
			}),
			[]string{"hf-checkbox rk-checkbox", "checked", "disabled", "Accept"},
		},
		{
			"RadioButton",
			rivetkit.RenderRadioButton(rivetkit.RadioButtonProps{
				Name: "tier", Value: "pro", Label: "Pro", Checked: true, Disabled: true, ClassName: "rb-x",
			}),
			[]string{"hf-radiobutton rk-radiobutton", `name="tier"`, `value="pro"`, "checked", "disabled"},
		},
		{
			"ToggleSwitch",
			rivetkit.RenderToggleSwitch(rivetkit.ToggleSwitchProps{
				Checked: true, Disabled: true, AriaLabel: "Dark mode", ClassName: "ts-x",
			}),
			[]string{"hf-toggleswitch rk-toggleswitch", "hf-toggle-switch--active", `aria-checked="true"`, "disabled"},
		},
		{
			"Select",
			rivetkit.RenderSelect(rivetkit.SelectProps{
				Name: "opt", Placeholder: "Choose", Options: opts, Disabled: true, ClassName: "sel-x",
			}),
			[]string{"hf-select rk-select", "Choose", "selected", "disabled"},
		},
		{
			"MultiSelectSelected",
			rivetkit.RenderMultiSelect(rivetkit.MultiSelectProps{
				Name: "tags", Options: opts, Disabled: true, ClassName: "ms-x",
			}),
			[]string{"hf-multiselect rk-multiselect", "hf-multiselect__chips", "Alpha", "disabled"},
		},
		{
			"MultiSelectEmpty",
			rivetkit.RenderMultiSelect(rivetkit.MultiSelectProps{
				Options: []rivetkit.SelectOption{{Value: "a", Label: "Alpha"}},
			}),
			[]string{"hf-multiselect rk-multiselect", "Select options"},
		},
		{
			"SliderRange",
			rivetkit.RenderSlider(rivetkit.SliderProps{
				Value: 20, RangeEnd: floatPtr(80), Min: 0, Max: 100, Step: 5, Disabled: true, AriaLabel: "Price", ClassName: "sl-x",
			}),
			[]string{"hf-slider rk-slider", "--hf-slider-lo:20.0%", "--hf-slider-hi:80.0%", "disabled"},
		},
		{
			"SliderSingle",
			rivetkit.RenderSlider(rivetkit.SliderProps{Value: 150, Min: 0, Max: 0, Step: 0}),
			[]string{"hf-slider rk-slider", "hf-slider__range", "--hf-slider-hi:100.0%"},
		},
		{
			"SliderClampLow",
			rivetkit.RenderSlider(rivetkit.SliderProps{Value: -10, Min: 0, Max: 100}),
			[]string{"--hf-slider-hi:0.0%"},
		},
		{
			"Rating",
			rivetkit.RenderRating(rivetkit.RatingProps{Value: 4, Stars: 5, Readonly: true, ClassName: "rt-x"}),
			[]string{"hf-rating rk-rating", "hf-rating__item--active", "hf-rating__item--readonly", "4 of 5"},
		},
		{
			"RatingDefaults",
			rivetkit.RenderRating(rivetkit.RatingProps{Value: -1, Stars: 0}),
			[]string{"0 of 5"},
		},
		{
			"RatingClampHigh",
			rivetkit.RenderRating(rivetkit.RatingProps{Value: 10, Stars: 5}),
			[]string{"5 of 5"},
		},
		{
			"Knob",
			rivetkit.RenderKnob(rivetkit.KnobProps{Value: 75, Min: 0, Max: 100, Size: 0, Suffix: "%", ClassName: "kb-x"}),
			[]string{"hf-knob rk-knob", `width="100"`, "75%"},
		},
		{
			"KnobClamp",
			rivetkit.RenderKnob(rivetkit.KnobProps{Value: -5, Min: 0, Max: 0}) + rivetkit.RenderKnob(rivetkit.KnobProps{Value: 200, Min: 0, Max: 100}),
			[]string{"hf-knob rk-knob"},
		},
		{
			"FloatLabel",
			rivetkit.RenderFloatLabel(rivetkit.FloatLabelProps{
				InputID: "email", Label: "Email", InputHTML: `<input id="email" />`, ClassName: "fl-x",
			}),
			[]string{"hf-floatlabel rk-floatlabel", `for="email"`, "Email"},
		},

		// Data (11)
		{
			"Avatar",
			rivetkit.RenderAvatar(rivetkit.AvatarProps{Label: "RK", Image: "/a.png", Size: rivetkit.SizeLarge, Circle: true, ClassName: "av-x"}),
			[]string{"hf-avatar rk-avatar", "hf-avatar--circle", `<img src="/a.png"`},
		},
		{
			"AvatarInitials",
			rivetkit.RenderAvatar(rivetkit.AvatarProps{Label: "RK"}),
			[]string{"hf-avatar--square", "<span>RK</span>"},
		},
		{
			"Chip",
			rivetkit.RenderChip(rivetkit.ChipProps{Label: "Filter", Icon: "check", ClassName: "ch-x"}),
			[]string{"hf-chip rk-chip", "Filter", "<svg"},
		},
		{
			"StatsCard",
			rivetkit.RenderStatsCard("Nodes", "48", "+2", true),
			[]string{"hf-stats-card rk-stats-card", "hf-stats-card--highlight", "+2"},
		},
		{
			"HfIcon",
			rivetkit.RenderHfIcon(rivetkit.HfIconProps{Name: "check", Size: 16, ClassName: "ic-x"}) +
				rivetkit.RenderHfIcon(rivetkit.HfIconProps{Name: "does-not-exist", Size: 16}),
			[]string{"hf-icon rk-icon ic-x"},
		},
		{
			"Image",
			rivetkit.RenderImage(rivetkit.ImageProps{Src: "/pic.png", Alt: "Pic", Width: "200", Height: "100", Preview: true, ClassName: "im-x"}),
			[]string{"hf-image rk-image", "hf-image--previewable", `width="200"`, `height="100"`},
		},
		{
			"PremiumBadge",
			rivetkit.RenderPremiumBadge(rivetkit.PremiumBadgeProps{ClassName: "pb-x"}),
			[]string{"hf-premium-badge rk-premium-badge", "Pro", "<svg"},
		},
		{
			"Column",
			rivetkit.RenderColumn(rivetkit.ColumnProps{Field: "name", Header: "Name", ClassName: "col-x"}),
			[]string{"hf-column rk-column", `data-field="name"`, "Name"},
		},
		{
			"DataTable",
			rivetkit.RenderDataTable(rivetkit.DataTableProps{
				Columns: []rivetkit.DataTableColumn{
					{Field: "name", Header: "Name", Sortable: true, SortOrder: rivetkit.SortAscending},
					{Field: "score", Header: "Score", Sortable: true, SortOrder: rivetkit.SortDescending},
					{Field: "role", Header: "Role", Sortable: false, SortOrder: rivetkit.SortNone},
				},
				Rows:      [][]string{{"Ada", "99", "Admin"}},
				Striped:   true,
				Caption:   "Users",
				ClassName: "dt-x",
			}),
			[]string{"hf-datatable rk-datatable", "hf-data-table--striped", `aria-sort="ascending"`, `aria-sort="descending"`, "<caption>Users</caption>", "Ada"},
		},
		{
			"DataTableEmpty",
			rivetkit.RenderDataTable(rivetkit.DataTableProps{}),
			[]string{"hf-data-table__empty-row", "No records found"},
		},
		{
			"DataViewGrid",
			rivetkit.RenderDataView(rivetkit.DataViewProps{Items: []string{"A", "B"}, Layout: rivetkit.DataViewGrid, ClassName: "dv-x"}),
			[]string{"hf-dataview rk-dataview", "hf-dataview--grid", "A"},
		},
		{
			"DataViewEmpty",
			rivetkit.RenderDataView(rivetkit.DataViewProps{}),
			[]string{"hf-dataview--list", "No items"},
		},
		{
			"Carousel",
			rivetkit.RenderCarousel(rivetkit.CarouselProps{
				Items:     []rivetkit.CarouselItem{{Title: "Slide 1", Description: "Desc"}},
				ClassName: "car-x",
			}),
			[]string{"hf-carousel rk-carousel", "Slide 1", "Desc"},
		},
		{
			"Timeline",
			rivetkit.RenderTimeline(rivetkit.TimelineProps{
				Events:     []rivetkit.TimelineEvent{{Status: "Shipped", Date: "2026-01-01", Description: "Live"}},
				Horizontal: true,
				ClassName:  "tl-x",
			}),
			[]string{"hf-timeline rk-timeline", "hf-timeline--horizontal", "Shipped", "2026-01-01", "Live"},
		},

		// Layout (8)
		{
			"Accordion",
			rivetkit.RenderAccordion(rivetkit.AccordionProps{
				Items: []rivetkit.AccordionItem{
					{Header: "Q1", Content: "A1", Expanded: true},
					{Header: "Q2", Content: "A2", Expanded: false},
				},
				ClassName: "acc-x",
			}),
			[]string{"hf-accordion rk-accordion", "hf-accordion-item--expanded", `aria-expanded="true"`, `aria-expanded="false"`},
		},
		{
			"Card",
			rivetkit.RenderCard(rivetkit.CardProps{Title: "T", SubTitle: "ST", Content: "C", Footer: "F", ClassName: "cd-x"}),
			[]string{"hf-card rk-card", "hf-card__title", "hf-card__subtitle", "hf-card__content", "hf-card__footer"},
		},
		{
			"Dialog",
			rivetkit.RenderDialog(rivetkit.DialogProps{Title: "Confirm", Content: "Proceed?", Footer: "OK", Visible: true, Closable: true, ClassName: "dlg-x"}),
			[]string{"hf-dialog rk-dialog", `role="dialog"`, "hf-dialog__close", "hf-dialog__footer"},
		},
		{
			"Divider",
			rivetkit.RenderDivider(true, "div-x") + rivetkit.RenderDivider(false, ""),
			[]string{"hf-divider rk-divider", "hf-divider--vertical", "hf-divider--horizontal"},
		},
		{
			"Drawer",
			rivetkit.RenderDrawer(rivetkit.DrawerProps{Title: "Nav", Content: "Links", Position: rivetkit.DrawerLeft, Visible: true, ClassName: "drw-x"}),
			[]string{"hf-drawer rk-drawer", "hf-drawer--left", "Nav"},
		},
		{
			"Fieldset",
			rivetkit.RenderFieldset(rivetkit.FieldsetProps{Legend: "Profile", Content: "Fields", Toggleable: true, ClassName: "fs-x"}),
			[]string{"hf-fieldset rk-fieldset", "hf-fieldset--toggleable", "Profile"},
		},
		{
			"Panel",
			rivetkit.RenderPanel("Summary", "Body"),
			[]string{"hf-panel rk-panel", "hf-panel__title", "Summary", "Body"},
		},
		{
			"Toolbar",
			rivetkit.RenderToolbar(rivetkit.ToolbarProps{Start: "L", Center: "M", End: "R", AriaLabel: "Actions", ClassName: "tb-x"}),
			[]string{"hf-toolbar rk-toolbar", `role="toolbar"`, "hf-toolbar__center"},
		},

		// Feedback (8)
		{
			"Badge",
			rivetkit.RenderBadge(rivetkit.BadgeProps{Value: "New", Severity: rivetkit.SeverityWarn, Size: rivetkit.SizeLarge, Pill: true, ClassName: "bg-x"}) +
				rivetkit.RenderBadge(rivetkit.BadgeProps{Value: "Ignored", Dot: true}),
			[]string{"hf-badge rk-badge", "hf-badge--pill", "hf-badge--dot"},
		},
		{
			"Tag",
			rivetkit.RenderTag(rivetkit.TagProps{Value: "v1", Severity: rivetkit.SeverityInfo, Rounded: true, ClassName: "tg-x"}),
			[]string{"hf-tag rk-tag", "hf-tag--rounded", "v1"},
		},
		{
			"Message",
			rivetkit.RenderMessage("Done", rivetkit.SeveritySuccess),
			[]string{"hf-message rk-message", "hf-message--success", "Done"},
		},
		{
			"InlineMessage",
			rivetkit.RenderInlineMessage("Hint", rivetkit.SeverityWarn),
			[]string{"hf-inline-message rk-inline-message", "hf-inline-message--warn"},
		},
		{
			"Toast",
			rivetkit.RenderToast(rivetkit.ToastProps{Summary: "Saved", Detail: "All good", Severity: rivetkit.SeveritySuccess, Closable: true, ClassName: "tst-x"}),
			[]string{"hf-toast rk-toast", "hf-toast-item--success", "hf-toast-close", "All good"},
		},
		{
			"ProgressBar",
			rivetkit.RenderProgressBar(-10, false) + rivetkit.RenderProgressBar(150, true),
			[]string{"hf-progressbar rk-progressbar", `aria-valuenow="0"`, `aria-valuenow="100"`, "100%"},
		},
		{
			"ProgressSpinner",
			rivetkit.RenderProgressSpinner(0, ""),
			[]string{"rk-progress-spinner", `width:32px`, `aria-label="Loading"`},
		},
		{
			"Skeleton",
			rivetkit.RenderSkeleton("", "", true),
			[]string{"hf-skeleton rk-skeleton", "hf-skeleton--circle", "width:100%"},
		},

		// Navigation (7)
		{
			"AppNavbar",
			rivetkit.RenderAppNavbar(rivetkit.AppNavbarProps{
				Brand:     "Rivet",
				Links:     []rivetkit.NavLink{{Label: "Docs", Href: "/docs", Active: true}, {Label: "API", Href: "/api"}},
				ClassName: "nb-x",
			}),
			[]string{"hf-navbar rk-navbar", "hf-navbar__link--active", `aria-current="page"`, "Rivet"},
		},
		{
			"AppFooter",
			rivetkit.RenderAppFooter(rivetkit.AppFooterProps{
				AppName:   "Rivet",
				Tagline:   "Universal UI",
				Copyright: "2026",
				Columns:   []rivetkit.FooterColumn{{Title: "Docs", Links: []rivetkit.NavLink{{Label: "Guide", Href: "/guide"}}}},
				ClassName: "ft-x",
			}),
			[]string{"hf-app-footer rk-app-footer", "Universal UI", "2026", "Guide"},
		},
		{
			"Breadcrumb",
			rivetkit.RenderBreadcrumb(rivetkit.BreadcrumbProps{
				Items:     []rivetkit.BreadcrumbItem{{Label: "Home", Href: "/"}, {Label: "Docs"}},
				ClassName: "bc-x",
			}),
			[]string{"hf-breadcrumb rk-breadcrumb", "hf-breadcrumb__separator", `aria-current="page"`},
		},
		{
			"Menu",
			rivetkit.RenderMenu(rivetkit.MenuProps{
				Items: []rivetkit.MenuItem{
					{Label: "Open", Href: "/open"},
					{Separator: true},
					{Label: "Locked", Disabled: true},
				},
				AriaLabel: "File menu",
				ClassName: "mn-x",
			}),
			[]string{"hf-menu rk-menu", "hf-menu__separator", "hf-menu__item--disabled", "Open"},
		},
		{
			"Paginator",
			rivetkit.RenderPaginator(rivetkit.PaginatorProps{CurrentPage: 0, TotalPages: 0, ClassName: "pg-x"}) +
				rivetkit.RenderPaginator(rivetkit.PaginatorProps{CurrentPage: 99, TotalPages: 3}),
			[]string{"hf-paginator rk-paginator", "hf-paginator__page--active", `aria-current="page"`},
		},
		{
			"Steps",
			rivetkit.RenderSteps(rivetkit.StepsProps{
				Items:     []rivetkit.StepItem{{Label: "One", Completed: true}, {Label: "Two", Active: true}},
				ClassName: "st-x",
			}),
			[]string{"hf-steps rk-steps", "hf-steps__item--completed", "hf-steps__item--active", `aria-current="step"`},
		},
		{
			"Tabs",
			rivetkit.RenderTabs(rivetkit.TabsProps{
				Tabs: []rivetkit.TabItem{
					{ID: "one", Label: "One", Content: "Body 1", Active: true},
					{ID: "two", Label: "Two", Content: "Body 2", Disabled: true},
				},
				ClassName: "tb-x",
			}),
			[]string{"hf-tabs rk-tabs", "hf-tabs__tab--active", "hf-tabs__tab--disabled", `role="tabpanel"`},
		},
	}

	for _, tc := range checks {
		got := string(tc.html)
		for _, want := range tc.want {
			if !strings.Contains(got, want) {
				t.Fatalf("%s expected substring %q in %s", tc.name, want, got)
			}
		}
	}
}

func TestHTMLEscapingPreventsXSS(t *testing.T) {
	payload := `<script>alert("xss")</script>`
	attrPayload := `x" onclick="evil`
	samples := []template.HTML{
		rivetkit.RenderSVG("check", 16, attrPayload),
		rivetkit.RenderComponent("Button", "div", attrPayload, "ok"),
		rivetkit.RenderButton(rivetkit.ButtonProps{Label: payload, ID: attrPayload}),
		rivetkit.RenderCard(rivetkit.CardProps{Title: payload, SubTitle: payload, Content: payload, Footer: payload}),
		rivetkit.RenderInputText(payload, payload, true, true),
		rivetkit.RenderTextarea(rivetkit.TextareaProps{Value: payload, Placeholder: payload}),
		rivetkit.RenderMessage(payload, rivetkit.SeverityDanger),
		rivetkit.RenderToast(rivetkit.ToastProps{Summary: payload, Detail: payload}),
		rivetkit.RenderPanel(payload, payload),
		rivetkit.RenderDivider(false, attrPayload),
		rivetkit.RenderSkeleton(attrPayload, attrPayload, false),
		rivetkit.RenderDialog(rivetkit.DialogProps{Title: payload, Content: payload, Visible: true}),
		rivetkit.RenderDrawer(rivetkit.DrawerProps{Title: payload, Content: payload, Visible: true}),
		rivetkit.RenderAppNavbar(rivetkit.AppNavbarProps{Brand: payload}),
		rivetkit.RenderAppFooter(rivetkit.AppFooterProps{AppName: payload, Copyright: payload}),
	}
	for i, s := range samples {
		got := string(s)
		if strings.Contains(got, "<script>") {
			t.Fatalf("sample %d did not escape <script>: %s", i, got)
		}
		if strings.Contains(got, `onclick="evil"`) {
			t.Fatalf("sample %d did not escape attribute breakout: %s", i, got)
		}
	}
}

func TestFuncMap(t *testing.T) {
	fm := rivetkit.FuncMap()
	if len(fm) != 50 {
		t.Fatalf("expected 50 FuncMap helpers (rkIcon + rkComponent + 48 components), got %d", len(fm))
	}
	for _, spec := range rivetkit.Components {
		key := "rk" + spec.Name
		if fm[key] == nil {
			t.Fatalf("FuncMap missing helper %q", key)
		}
	}
	for _, extra := range []string{"rkIcon", "rkComponent"} {
		if fm[extra] == nil {
			t.Fatalf("FuncMap missing helper %q", extra)
		}
	}
}
