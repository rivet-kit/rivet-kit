package rivetkit_test

import (
	"strings"
	"testing"

	"github.com/rivet-kit/rivet-kit/pkg/rivetkit"
)

func TestTokens(t *testing.T) {
	if rivetkit.ColorPrimary500 != "#3a9153" {
		t.Fatalf("expected Primary500 to be #3a9153, got %s", rivetkit.ColorPrimary500)
	}
	if rivetkit.ColorSurfaceLight != "#ffffff" {
		t.Fatalf("expected SurfaceLight to be #ffffff, got %s", rivetkit.ColorSurfaceLight)
	}
}

func TestIcons(t *testing.T) {
	glyph, ok := rivetkit.GetGlyph("check")
	if !ok {
		t.Fatal("expected check glyph to exist")
	}
	if glyph.Name != "check" {
		t.Fatalf("expected glyph name to be check, got %s", glyph.Name)
	}

	svg := string(rivetkit.RenderSVG("check", 18, "custom-class"))
	if !strings.Contains(svg, `width="18"`) {
		t.Fatalf("expected svg width 18, got %s", svg)
	}
	if !strings.Contains(svg, "hf-icon rk-icon custom-class") {
		t.Fatalf("expected dual classes in svg, got %s", svg)
	}
}

func TestRenderButton(t *testing.T) {
	btn := string(rivetkit.RenderButton(rivetkit.ButtonProps{
		Label:    "Submit",
		Variant:  rivetkit.VariantSolid,
		Severity: rivetkit.SeverityPrimary,
		Size:     rivetkit.SizeMedium,
		Icon:     "check",
	}))

	if !strings.Contains(btn, "hf-btn rk-btn") {
		t.Fatalf("expected dual classes, got %s", btn)
	}
	if !strings.Contains(btn, "hf-btn--solid") {
		t.Fatalf("expected solid class, got %s", btn)
	}
	if !strings.Contains(btn, "hf-btn--primary") {
		t.Fatalf("expected primary class, got %s", btn)
	}
	if !strings.Contains(btn, "hf-btn--md") {
		t.Fatalf("expected md size, got %s", btn)
	}
	if !strings.Contains(btn, `class="hf-btn__label">Submit</span>`) {
		t.Fatalf("expected label markup, got %s", btn)
	}
	if !strings.Contains(btn, "<svg") {
		t.Fatalf("expected svg icon in button, got %s", btn)
	}
}

func TestRenderBadge(t *testing.T) {
	badge := string(rivetkit.RenderBadge(rivetkit.BadgeProps{
		Value:    "New",
		Severity: rivetkit.SeverityWarn,
		Size:     rivetkit.SizeLarge,
		Pill:     true,
	}))

	if !strings.Contains(badge, "hf-badge rk-badge") {
		t.Fatalf("expected dual classes, got %s", badge)
	}
	if !strings.Contains(badge, "hf-badge--warn") {
		t.Fatalf("expected warn class, got %s", badge)
	}
	if !strings.Contains(badge, "hf-badge--large") {
		t.Fatalf("expected large class, got %s", badge)
	}
	if !strings.Contains(badge, "hf-badge--pill") {
		t.Fatalf("expected pill class, got %s", badge)
	}
	if !strings.Contains(badge, "New") {
		t.Fatalf("expected badge value, got %s", badge)
	}
}

func TestEmbeddedCSS(t *testing.T) {
	css := rivetkit.GetEmbeddedCSS()
	if !strings.Contains(css, ".hf-btn") {
		t.Fatal("expected embedded CSS to contain .hf-btn")
	}
	if !strings.Contains(css, "--color-forest-500") {
		t.Fatal("expected embedded CSS to contain theme variables")
	}
}
