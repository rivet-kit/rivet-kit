package rivetkit

import (
	_ "embed"
)

//go:embed assets/style.css
var StyleCSS string

//go:embed assets/theme.css
var ThemeCSS string

// GetEmbeddedCSS returns the full combined stylesheet for inlining or serving.
func GetEmbeddedCSS() string {
	return ThemeCSS + "\n" + StyleCSS
}
