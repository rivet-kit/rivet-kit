import React, { useEffect, useState } from "react";
import type { AppNavbarLink, AppNavbarLocaleOption, BaseAppNavbarProps } from "@rivet-kit/core";
import Button from "./Button";
import Select from "./Select";
import HfIcon from "./HfIcon";

export type { AppNavbarLink, AppNavbarLocaleOption };

export interface AppNavbarProps extends BaseAppNavbarProps {
  onUpdateLocale?: (value: string) => void;
  onToggleTheme?: () => void;
  actions?: React.ReactNode;
  leading?: React.ReactNode;
  logo?: React.ReactNode;
  drawerActions?: (helpers: { close: () => void }) => React.ReactNode;
  className?: string;
}

export const AppNavbar: React.FC<AppNavbarProps> = ({
  homeTo,
  links = [],
  locale,
  localeOptions,
  localeAriaLabel,
  themeIcon,
  themeLabel,
  brandName = "Rivet",
  logoSrc = "/logo-mark.svg",
  menuOpenLabel,
  menuCloseLabel,
  compactMobile = false,
  onUpdateLocale,
  onToggleTheme,
  actions,
  leading,
  logo,
  drawerActions,
  className = "",
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <header className={`hf-navbar ${scrolled ? "hf-navbar--scrolled" : ""} ${className}`.trim()}>
      <div className="hf-navbar__inner">
        <div className="hf-navbar__start">
          {leading}
          {logo ? (
            logo
          ) : (
            <a href={homeTo} className="hf-navbar__brand">
              <img src={logoSrc} alt="" className="hf-navbar__brand-img" />
              <span className="hf-navbar__brand-text">{brandName}</span>
            </a>
          )}
        </div>

        {/* Desktop Links */}
        <nav className="hf-navbar__links">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.href ?? link.to ?? "#"}
              className={`hf-navbar__link ${link.active ? "hf-navbar__link--active" : ""}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hf-navbar__actions">
          {!compactMobile && (
            <div className="hf-navbar__actions-group">
              <Select
                value={locale}
                options={localeOptions}
                onChange={onUpdateLocale}
                aria-label={localeAriaLabel}
                className="w-24 text-xs py-1"
              />
              <Button
                variant="ghost"
                size="sm"
                icon={themeIcon}
                label={themeIcon === "moon" ? "Dark" : "Light"}
                aria-label={themeLabel}
                className="hf-navbar__theme-btn"
                onClick={onToggleTheme}
              />
            </div>
          )}

          {actions && <div className="hf-navbar__custom-actions">{actions}</div>}

          {/* Mobile hamburger */}
          <button
            type="button"
            className="hf-navbar__toggle"
            aria-label={drawerOpen ? menuCloseLabel : menuOpenLabel}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <HfIcon name={drawerOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 top-16 z-50 bg-black/50 md:hidden flex flex-col justify-end">
          <div className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 p-6 flex flex-col gap-4">
            <nav className="flex flex-col gap-3">
              {links.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href ?? link.to ?? "#"}
                  onClick={closeDrawer}
                  className={`text-base font-semibold py-1 ${
                    link.active
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-gray-700 dark:text-gray-300"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
              <Select
                value={locale}
                options={localeOptions}
                onChange={(val) => {
                  onUpdateLocale?.(val);
                  closeDrawer();
                }}
                aria-label={localeAriaLabel}
                className="w-32 text-xs"
              />
              <Button
                variant="ghost"
                size="sm"
                icon={themeIcon}
                label={themeLabel}
                className="hf-navbar__theme-btn"
                onClick={() => {
                  onToggleTheme?.();
                  closeDrawer();
                }}
              />
            </div>

            {drawerActions && <div className="pt-2">{drawerActions({ close: closeDrawer })}</div>}
          </div>
        </div>
      )}
    </header>
  );
};

export default AppNavbar;
