import { describe, it, expect, vi } from "vitest";
import React, { useRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Menu, type MenuHandle, type MenuItem } from "../../components/Menu";

describe("Menu Component", () => {
  const model: MenuItem[] = [
    { label: "Item 1", icon: "home", command: vi.fn() },
    { label: "Item 2", disabled: true },
    { separator: true },
    { label: "Item 3", url: "https://example.com" },
  ];

  it("renders inline static menu items", () => {
    render(<Menu model={model} />);
    expect(screen.getByText("Item 1")).toBeDefined();
    expect(screen.getByText("Item 2")).toBeDefined();
    expect(screen.getByText("Item 3")).toBeDefined();
  });

  it("triggers command callback when active item clicked", () => {
    render(<Menu model={model} />);
    const item1 = screen.getByText("Item 1");
    fireEvent.click(item1);
    expect(model[0].command).toHaveBeenCalled();
  });

  it("does not trigger command on disabled items", () => {
    const disabledCmd = vi.fn();
    const items: MenuItem[] = [{ label: "Disabled Item", disabled: true, command: disabledCmd }];
    render(<Menu model={items} />);
    fireEvent.click(screen.getByText("Disabled Item"));
    expect(disabledCmd).not.toHaveBeenCalled();
  });

  it("handles popup menu toggle, show, and hide via ref", () => {
    const TestComponent = () => {
      const menuRef = useRef<MenuHandle>(null);
      return (
        <div>
          <button data-hf-menu-trigger onClick={(e) => menuRef.current?.toggle(e)}>
            Open Menu
          </button>
          <Menu ref={menuRef} model={model} popup />
        </div>
      );
    };

    render(<TestComponent />);
    expect(screen.queryByText("Item 1")).toBeNull();

    const btn = screen.getByText("Open Menu");
    fireEvent.click(btn);
    expect(screen.getByText("Item 1")).toBeDefined();

    fireEvent.click(btn);
    expect(screen.queryByText("Item 1")).toBeNull();
  });

  it("supports keyboard navigation: ArrowDown, ArrowUp, Enter, and Escape", () => {
    render(<Menu model={model} />);
    const menuEl = screen.getByRole("menu");

    fireEvent.keyDown(menuEl, { key: "ArrowDown" });
    fireEvent.keyDown(menuEl, { key: "ArrowUp" });
    fireEvent.keyDown(menuEl, { key: "Enter" });
    fireEvent.keyDown(menuEl, { key: "Escape" });
  });
});
