package main

import (
	"fmt"

	"github.com/rivet-kit/rivet-kit/pkg/rivetkit"
)

func main() {
	html := rivetkit.RenderButton(rivetkit.ButtonProps{
		Label:    "Parity Check",
		Variant:  rivetkit.VariantSolid,
		Severity: rivetkit.SeverityPrimary,
		Size:     rivetkit.SizeMedium,
		Icon:     "check",
	})
	fmt.Print(html)
}
