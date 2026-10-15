import { describe, it, expect } from "vitest";
import * as barrel from "../index";
import * as icons from "../icons/iconRegistry";

describe("React Barrel and Icon Registry Re-exports", () => {
  it("exports all components and hooks from barrel index", () => {
    expect(barrel.Button).toBeDefined();
    expect(barrel.InputText).toBeDefined();
    expect(barrel.Card).toBeDefined();
    expect(barrel.Dialog).toBeDefined();
    expect(barrel.Drawer).toBeDefined();
    expect(barrel.Toast).toBeDefined();
    expect(barrel.useToast).toBeDefined();
    expect(barrel.DataTable).toBeDefined();
    expect(barrel.AppNavbar).toBeDefined();
    expect(barrel.AppFooter).toBeDefined();
    expect(barrel.useAppBreakpoints).toBeDefined();
  });

  it("exports registry helpers from iconRegistry", () => {
    expect(icons.registerIcon).toBeDefined();
    expect(icons.registerIcons).toBeDefined();
    expect(icons.unregisterIcon).toBeDefined();
    expect(icons.clearCustomIcons).toBeDefined();
    expect(icons.getRegisteredIcon).toBeDefined();
    expect(icons.isSvgPath).toBeDefined();
    expect(icons.tokenToName).toBeDefined();
  });
});
