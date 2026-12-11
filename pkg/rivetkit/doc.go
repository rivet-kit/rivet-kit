// Package rivetkit provides official Go server-side rendering helpers,
// embedded self-contained CSS design tokens, 48 SVG icon glyphs, and
// dual hf-*/rk-* BEM component contracts for Rivet Kit.
package rivetkit

import "html/template"

// FuncMap returns a ready-to-use html/template.FuncMap exposing Rivet Kit
// SVG icon and component renderers to Go templates.
func FuncMap() template.FuncMap {
	return template.FuncMap{
		"rkIcon":            RenderSVG,
		"rkComponent":       RenderComponent,
		"rkButton":          RenderButton,
		"rkBadge":           RenderBadge,
		"rkCard":            RenderCard,
		"rkTag":             RenderTag,
		"rkChip":            RenderChip,
		"rkAvatar":          RenderAvatar,
		"rkDivider":         RenderDivider,
		"rkSkeleton":        RenderSkeleton,
		"rkProgressBar":     RenderProgressBar,
		"rkProgressSpinner": RenderProgressSpinner,
		"rkMessage":         RenderMessage,
		"rkInlineMessage":   RenderInlineMessage,
		"rkInputText":       RenderInputText,
		"rkStatsCard":       RenderStatsCard,
		"rkPanel":           RenderPanel,
	}
}
