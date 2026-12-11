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

func TestAll48Components(t *testing.T) {
	if len(rivetkit.Components) != 48 {
		t.Fatalf("expected 48 components, got %d", len(rivetkit.Components))
	}
	for _, spec := range rivetkit.Components {
		resolved, ok := rivetkit.GetComponentSpec(spec.Name)
		if !ok {
			t.Fatalf("expected component %s to resolve", spec.Name)
		}
		if resolved != spec {
			t.Fatalf("spec mismatch for %s", spec.Name)
		}
		html := string(rivetkit.RenderComponent(spec.Name, "div", "", "ok"))
		if !strings.Contains(html, spec.Bem) || !strings.Contains(html, spec.Rk) {
			t.Fatalf("expected %s to render dual classes (%s, %s), got %s", spec.Name, spec.Bem, spec.Rk, html)
		}
	}
}

func TestExtendedRenderers(t *testing.T) {
	checks := []struct {
		name string
		html string
		want string
	}{
		{"Tag", string(rivetkit.RenderTag(rivetkit.TagProps{Value: "v1", Severity: rivetkit.SeverityInfo, Rounded: true})), "hf-tag rk-tag"},
		{"Chip", string(rivetkit.RenderChip(rivetkit.ChipProps{Label: "Filter", Icon: "check"})), "hf-chip rk-chip"},
		{"Avatar", string(rivetkit.RenderAvatar(rivetkit.AvatarProps{Label: "RK", Circle: true})), "hf-avatar rk-avatar"},
		{"Divider", string(rivetkit.RenderDivider(false, "")), "hf-divider rk-divider"},
		{"Skeleton", string(rivetkit.RenderSkeleton("", "", true)), "hf-skeleton rk-skeleton"},
		{"ProgressBar", string(rivetkit.RenderProgressBar(75, true)), "hf-progressbar rk-progressbar"},
		{"ProgressSpinner", string(rivetkit.RenderProgressSpinner(32, "Wait")), "rk-progress-spinner"},
		{"Message", string(rivetkit.RenderMessage("Done", rivetkit.SeveritySuccess)), "hf-message rk-message"},
		{"InlineMessage", string(rivetkit.RenderInlineMessage("Hint", rivetkit.SeverityWarn)), "hf-inline-message rk-inline-message"},
		{"InputText", string(rivetkit.RenderInputText("abc", "Enter", false, false)), "hf-inputtext rk-inputtext"},
		{"StatsCard", string(rivetkit.RenderStatsCard("Nodes", "48", "+2", true)), "hf-stats-card rk-stats-card"},
		{"Panel", string(rivetkit.RenderPanel("Summary", "Body")), "hf-panel rk-panel"},
	}
	for _, tc := range checks {
		if !strings.Contains(tc.html, tc.want) {
			t.Fatalf("%s expected substring %q in %s", tc.name, tc.want, tc.html)
		}
	}
}

func TestHTMLEscapingPreventsXSS(t *testing.T) {
	payload := `<script>alert("xss")</script>`
	btn := string(rivetkit.RenderButton(rivetkit.ButtonProps{
		Label: payload,
		ID:    `x" onclick="evil`,
	}))
	if strings.Contains(btn, "<script>") || !strings.Contains(btn, "&lt;script&gt;") {
		t.Fatalf("RenderButton did not escape XSS payload: %s", btn)
	}
	if strings.Contains(btn, `onclick="evil"`) {
		t.Fatalf("RenderButton did not escape ID attribute: %s", btn)
	}
	card := string(rivetkit.RenderCard(rivetkit.CardProps{
		Title:    payload,
		SubTitle: payload,
		Content:  payload,
		Footer:   payload,
	}))
	if strings.Contains(card, "<script>") {
		t.Fatalf("RenderCard did not escape XSS payload: %s", card)
	}
	input := string(rivetkit.RenderInputText(payload, payload, true, true))
	if strings.Contains(input, "<script>") {
		t.Fatalf("RenderInputText did not escape XSS payload: %s", input)
	}
	msg := string(rivetkit.RenderMessage(payload, rivetkit.SeverityDanger))
	if strings.Contains(msg, "<script>") {
		t.Fatalf("RenderMessage did not escape XSS payload: %s", msg)
	}
	panel := string(rivetkit.RenderPanel(payload, payload))
	if strings.Contains(panel, "<script>") {
		t.Fatalf("RenderPanel did not escape XSS payload: %s", panel)
	}
}

func TestFuncMap(t *testing.T) {
	fm := rivetkit.FuncMap()
	for _, key := range []string{"rkButton", "rkIcon", "rkComponent", "rkCard", "rkBadge"} {
		if fm[key] == nil {
			t.Fatalf("FuncMap missing helper %q", key)
		}
	}
}
