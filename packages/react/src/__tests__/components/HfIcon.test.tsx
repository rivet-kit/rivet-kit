import { describe, it, expect } from "vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import HfIcon from "../../components/HfIcon";
import { registerIcon } from "../../icons/iconRegistry";

describe("React HfIcon", () => {
  it("renders standard built-in icons with custom sizes", () => {
    render(
      <>
        <HfIcon name="check" size={16} data-testid="icon-check" />
        <HfIcon name="sun" size={32} data-testid="icon-sun" />
      </>,
    );
    const check = screen.getByTestId("icon-check");
    expect(check.getAttribute("width")).toBe("16px");
    expect(check.getAttribute("height")).toBe("16px");

    const sun = screen.getByTestId("icon-sun");
    expect(sun.getAttribute("width")).toBe("32px");
  });

  it("resolves token aliases and applies custom spin class", () => {
    render(
      <HfIcon token="user.profile" data-testid="icon-token" className="animate-spin custom-spin" />,
    );
    const icon = screen.getByTestId("icon-token");
    expect(icon.className.baseVal ?? icon.className).toContain("animate-spin");
  });

  it("renders external direct SVG path and registered icons", () => {
    const customPath = "M10 10 H 90 V 90 H 10 L 10 10";
    registerIcon("app:box", customPath);

    render(
      <>
        <HfIcon path={customPath} viewBox="0 0 50 50" data-testid="direct-path" />
        <HfIcon name="app:box" data-testid="registered-path" />
      </>,
    );

    const direct = screen.getByTestId("direct-path");
    expect(direct.getAttribute("viewBox")).toBe("0 0 50 50");
    expect(direct.querySelector("path")?.getAttribute("d")).toBe(customPath);

    const registered = screen.getByTestId("registered-path");
    expect(registered.querySelector("path")?.getAttribute("d")).toBe(customPath);
  });

  it("renders multiple paths and custom multi-path definitions", () => {
    registerIcon("multi:icon", {
      paths: ["M0 0 L5 5", "M5 5 L10 10"],
      fill: "red",
    });

    render(
      <>
        <HfIcon paths={["M1 1 L2 2", "M3 3 L4 4"]} data-testid="multi-paths" />
        <HfIcon name="multi:icon" data-testid="registered-multi" />
      </>,
    );

    const multi = screen.getByTestId("multi-paths");
    expect(multi.querySelectorAll("path").length).toBe(2);

    const regMulti = screen.getByTestId("registered-multi");
    expect(regMulti.querySelectorAll("path").length).toBe(2);
  });

  it("handles unknown icon gracefully with fallback", () => {
    render(<HfIcon name="non-existent-icon" data-testid="icon-fallback" />);
    const fallback = screen.getByTestId("icon-fallback");
    expect(fallback).toBeDefined();
  });
});
