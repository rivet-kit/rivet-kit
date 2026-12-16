package main

import (
	"fmt"
	"io"
	"os"

	"github.com/rivet-kit/rivet-kit/pkg/rivetkit"
)

func buildSampleHTML() string {
	return string(rivetkit.RenderButton(rivetkit.ButtonProps{
		Label:    "Parity Check",
		Variant:  rivetkit.VariantSolid,
		Severity: rivetkit.SeverityPrimary,
		Size:     rivetkit.SizeMedium,
		Icon:     "check",
	}))
}

func run(w io.Writer) error {
	_, err := fmt.Fprint(w, buildSampleHTML())
	return err
}

func main() {
	_ = run(os.Stdout)
}
