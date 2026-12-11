// Package rivetkit provides official Go server-side rendering helpers,
// embedded self-contained CSS design tokens, 48 SVG icon glyphs, and
// dual hf-*/rk-* BEM component contracts for Rivet Kit.
package rivetkit

import "html/template"

// FuncMap returns a ready-to-use html/template.FuncMap exposing Rivet Kit
// SVG icon and all 48 typed component renderers to Go templates.
func FuncMap() template.FuncMap {
	return template.FuncMap{
		"rkIcon":            RenderSVG,
		"rkComponent":       RenderComponent,
		"rkAccordion":       RenderAccordion,
		"rkAppFooter":       RenderAppFooter,
		"rkAppNavbar":       RenderAppNavbar,
		"rkAvatar":          RenderAvatar,
		"rkBadge":           RenderBadge,
		"rkBreadcrumb":      RenderBreadcrumb,
		"rkButton":          RenderButton,
		"rkCard":            RenderCard,
		"rkCarousel":        RenderCarousel,
		"rkCheckbox":        RenderCheckbox,
		"rkChip":            RenderChip,
		"rkColumn":          RenderColumn,
		"rkDataTable":       RenderDataTable,
		"rkDataView":        RenderDataView,
		"rkDialog":          RenderDialog,
		"rkDivider":         RenderDivider,
		"rkDrawer":          RenderDrawer,
		"rkFieldset":        RenderFieldset,
		"rkFloatLabel":      RenderFloatLabel,
		"rkHfIcon":          RenderHfIcon,
		"rkImage":           RenderImage,
		"rkInlineMessage":   RenderInlineMessage,
		"rkInputNumber":     RenderInputNumber,
		"rkInputText":       RenderInputText,
		"rkKnob":            RenderKnob,
		"rkMenu":            RenderMenu,
		"rkMessage":         RenderMessage,
		"rkMultiSelect":     RenderMultiSelect,
		"rkPaginator":       RenderPaginator,
		"rkPanel":           RenderPanel,
		"rkPassword":        RenderPassword,
		"rkPremiumBadge":    RenderPremiumBadge,
		"rkProgressBar":     RenderProgressBar,
		"rkProgressSpinner": RenderProgressSpinner,
		"rkRadioButton":     RenderRadioButton,
		"rkRating":          RenderRating,
		"rkSelect":          RenderSelect,
		"rkSkeleton":        RenderSkeleton,
		"rkSlider":          RenderSlider,
		"rkStatsCard":       RenderStatsCard,
		"rkSteps":           RenderSteps,
		"rkTabs":            RenderTabs,
		"rkTag":             RenderTag,
		"rkTextarea":        RenderTextarea,
		"rkTimeline":        RenderTimeline,
		"rkToast":           RenderToast,
		"rkToggleSwitch":    RenderToggleSwitch,
		"rkToolbar":         RenderToolbar,
	}
}
