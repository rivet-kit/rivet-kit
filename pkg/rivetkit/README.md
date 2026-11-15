# rivetkit (Go Module)

Official Go ecosystem module for **Rivet Kit**: universal design tokens, embedded CSS, SVG icon glyphs, and SSR component renderers.

## Installation

```bash
go get github.com/rivet-kit/rivet-kit/pkg/rivetkit
```

## Features

- **Embedded CSS**: Ready-to-serve CSS bundles via `rivetkit.StyleCSS`, `rivetkit.ThemeCSS`, and `rivetkit.GetEmbeddedCSS()`.
- **48 SVG Icon Glyphs**: Safe HTML template renderers via `rivetkit.RenderSVG("check", 20, "")`.
- **Component Renderers**: Type-safe HTML templates for `Button`, `Badge`, and `Card` matching Rivet Kit's dual BEM (`hf-*` and `rk-*`) contract.

## Usage

```go
package main

import (
	"fmt"
	"github.com/rivet-kit/rivet-kit/pkg/rivetkit"
)

func main() {
	button := rivetkit.RenderButton(rivetkit.ButtonProps{
		Label:    "Get Started",
		Variant:  rivetkit.VariantSolid,
		Severity: rivetkit.SeverityPrimary,
		Size:     rivetkit.SizeMedium,
		Icon:     "arrowRight",
	})

	fmt.Println(button)
}
```
