package rivetkit

import (
	_ "embed"
)

// StyleCSS holds the embedded compiled Rivet Kit component stylesheet.
//
//go:embed assets/style.css
var StyleCSS string

// ThemeCSS holds the embedded Rivet Kit theme custom properties for light and dark modes.
//
//go:embed assets/theme.css
var ThemeCSS string

// GetEmbeddedCSS returns the full combined stylesheet for inlining or serving.
func GetEmbeddedCSS() string {
	return ThemeCSS + "\n" + StyleCSS
}
