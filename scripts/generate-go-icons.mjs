import fs from "node:fs";
import { BUILTIN_GLYPHS } from "../packages/core/dist/index.js";

let out = `package rivetkit

import (
	"fmt"
	"html/template"
)

// IconGlyph defines an SVG icon in the Rivet Kit catalog.
type IconGlyph struct {
	Name        string
	ViewBox     string
	InnerSVG    string
	DefaultSize int
}

var icons = map[string]IconGlyph{
`;

for (const [name, glyph] of Object.entries(BUILTIN_GLYPHS)) {
  const innerElements = glyph.elements
    .map((el) => {
      const attrs = Object.entries(el.attrs)
        .map(([k, v]) => `${k}="${v}"`)
        .join(" ");
      return `<${el.tag} ${attrs} />`;
    })
    .join("");
  const g = `<g stroke="${glyph.stroke || "currentColor"}" stroke-width="${glyph.strokeWidth || 1.8}" stroke-linecap="${glyph.strokeLinecap || "round"}" stroke-linejoin="${glyph.strokeLinejoin || "round"}" fill="${glyph.fill || "none"}">${innerElements}</g>`;
  const escapedG = g.replace(/`/g, "\\`");
  out += `\t"${name}": {\n\t\tName: "${name}",\n\t\tViewBox: "0 0 24 24",\n\t\tInnerSVG: \`${escapedG}\`,\n\t\tDefaultSize: 20,\n\t},\n`;
}

out += `}

// GetGlyph returns the IconGlyph for the given icon name.
func GetGlyph(name string) (IconGlyph, bool) {
	glyph, ok := icons[name]
	return glyph, ok
}

// RenderSVG returns the full SVG markup string for the given icon name.
func RenderSVG(name string, size int, className string) template.HTML {
	glyph, ok := icons[name]
	if !ok {
		return ""
	}
	if size <= 0 {
		size = glyph.DefaultSize
	}
	extraClass := ""
	if className != "" {
		extraClass = " " + className
	}
	raw := fmt.Sprintf(
		\`<svg xmlns="http://www.w3.org/2000/svg" width="%d" height="%d" viewBox="%s" fill="none" class="hf-icon rk-icon%s" aria-hidden="true">%s</svg>\`,
		size, size, glyph.ViewBox, extraClass, glyph.InnerSVG,
	)
	return template.HTML(raw)
}
`;

fs.writeFileSync("pkg/rivetkit/icons.go", out, "utf8");
console.log(`Generated pkg/rivetkit/icons.go with ${Object.keys(BUILTIN_GLYPHS).length} icons!`);
