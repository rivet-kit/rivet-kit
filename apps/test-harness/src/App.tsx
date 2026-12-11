import React, { useState, useEffect } from "react";
import { ButtonsFixture } from "./fixtures/ButtonsFixture";
import { FormsFixture } from "./fixtures/FormsFixture";
import { OverlaysFixture } from "./fixtures/OverlaysFixture";
import { ComplexFixture } from "./fixtures/ComplexFixture";
import { DataControlsFixture } from "./fixtures/DataControlsFixture";
import { ExtendedCatalogFixture } from "./fixtures/ExtendedCatalogFixture";
import { DocsPlayground } from "./docs/DocsPlayground";
import { Button } from "@rivet-kit/react";

type FixtureRoute =
  | "buttons"
  | "forms"
  | "overlays"
  | "complex"
  | "docs"
  | "data-controls"
  | "extended";

function getInitialRoute(): FixtureRoute {
  if (typeof window !== "undefined") {
    const param = new URLSearchParams(window.location.search).get("fixture");
    if (
      param === "buttons" ||
      param === "forms" ||
      param === "overlays" ||
      param === "complex" ||
      param === "docs" ||
      param === "data-controls" ||
      param === "extended"
    ) {
      return param;
    }
  }
  return "buttons";
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<FixtureRoute>(getInitialRoute);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    if (dark) {
      document.documentElement.setAttribute("data-theme", "dark");
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-[var(--color-border-subtle,rgba(255,255,255,0.1))] p-4 flex items-center justify-between bg-[var(--color-surface,#0c1a10)]">
        <div className="flex items-center gap-4">
          <span className="font-bold text-lg text-[var(--color-primary,#52b46e)]">
            Rivet Kit Test Harness
          </span>
          <nav className="flex gap-2">
            <Button
              size="sm"
              variant={route === "buttons" ? "solid" : "ghost"}
              label="Buttons"
              onClick={() => setRoute("buttons")}
              data-testid="nav-buttons"
            />
            <Button
              size="sm"
              variant={route === "forms" ? "solid" : "ghost"}
              label="Forms"
              onClick={() => setRoute("forms")}
              data-testid="nav-forms"
            />
            <Button
              size="sm"
              variant={route === "overlays" ? "solid" : "ghost"}
              label="Overlays"
              onClick={() => setRoute("overlays")}
              data-testid="nav-overlays"
            />
            <Button
              size="sm"
              variant={route === "complex" ? "solid" : "ghost"}
              label="Complex"
              onClick={() => setRoute("complex")}
              data-testid="nav-complex"
            />
            <Button
              size="sm"
              variant={route === "docs" ? "solid" : "ghost"}
              label="Docs & Playground"
              onClick={() => setRoute("docs")}
              data-testid="nav-docs"
            />
          </nav>
        </div>

        <Button
          size="sm"
          variant="outlined"
          icon={dark ? "sun" : "moon"}
          label={dark ? "Light Mode" : "Dark Mode"}
          onClick={() => setDark(!dark)}
          data-testid="theme-toggle"
        />
      </header>

      <main className="flex-1 overflow-auto">
        {route === "buttons" && <ButtonsFixture />}
        {route === "forms" && <FormsFixture />}
        {route === "overlays" && <OverlaysFixture />}
        {route === "complex" && <ComplexFixture />}
        {route === "data-controls" && <DataControlsFixture />}
        {route === "extended" && <ExtendedCatalogFixture />}
        {route === "docs" && <DocsPlayground />}
      </main>
    </div>
  );
};

export default App;
