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
    <header
      className={`hf-navbar rk-navbar ${scrolled ? "hf-navbar--scrolled" : ""} ${className}`.trim()}
    >
      <div className="hf-navbar__inner rk-navbar__inner">
        <div className="hf-navbar__start rk-navbar__start">
          {leading}
          {logo ? (
            logo
          ) : (
            <a href={homeTo} className="hf-navbar__brand rk-navbar__brand">
              <img src={logoSrc} alt="" className="hf-navbar__brand-img rk-navbar__brand-img" />
              <span className="hf-navbar__brand-text rk-navbar__brand-text">{brandName}</span>
            </a>
          )}
        </div>

        {/* Desktop Links */}
        <nav className="hf-navbar__links rk-navbar__links">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.href ?? link.to ?? "#"}
              className={`hf-navbar__link rk-navbar__link ${link.active ? "hf-navbar__link--active" : ""}`.trim()}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hf-navbar__actions rk-navbar__actions">
          {!compactMobile && (
            <div className="hf-navbar__actions-group rk-navbar__actions-group">
              <Select
                value={locale}
                options={localeOptions}
                onChange={onUpdateLocale}
                aria-label={localeAriaLabel}
                className="hf-navbar__locale-select rk-navbar__locale-select"
              />
              <Button
                variant="ghost"
                size="sm"
                icon={themeIcon}
                label={themeIcon === "moon" ? "Dark" : "Light"}
                aria-label={themeLabel}
                className="hf-navbar__theme-btn rk-navbar__theme-btn"
                onClick={onToggleTheme}
              />
            </div>
          )}

          {actions && (
            <div className="hf-navbar__custom-actions rk-navbar__custom-actions">{actions}</div>
          )}

          {/* Mobile hamburger */}
          <button
            type="button"
            className="hf-navbar__toggle rk-navbar__toggle"
            aria-label={drawerOpen ? menuCloseLabel : menuOpenLabel}
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            <HfIcon name={drawerOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="hf-navbar__drawer rk-navbar__drawer">
          <div
            className="hf-navbar__drawer-backdrop rk-navbar__drawer-backdrop"
            onClick={closeDrawer}
          />
          <div className="hf-navbar__drawer-panel rk-navbar__drawer-panel">
            <div className="hf-navbar__drawer-header rk-navbar__drawer-header">
              <span className="hf-navbar__drawer-title rk-navbar__drawer-title">{brandName}</span>
              <button
                type="button"
                className="hf-navbar__drawer-close rk-navbar__drawer-close"
                aria-label="Close"
                onClick={closeDrawer}
              >
                <HfIcon name="close" size={16} />
              </button>
            </div>
            <div className="hf-navbar__drawer-content rk-navbar__drawer-content">
              <nav className="hf-navbar__drawer-nav rk-navbar__drawer-nav">
                {links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.href ?? link.to ?? "#"}
                    onClick={closeDrawer}
                    className={`hf-navbar__drawer-link rk-navbar__drawer-link ${link.active ? "hf-navbar__drawer-link--active" : ""}`.trim()}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="hf-navbar__drawer-divider rk-navbar__drawer-divider" />

              <div className="hf-navbar__drawer-footer rk-navbar__drawer-footer">
                <Select
                  value={locale}
                  options={localeOptions}
                  onChange={(val) => {
                    onUpdateLocale?.(val);
                    closeDrawer();
                  }}
                  aria-label={localeAriaLabel}
                  className="hf-navbar__locale-select rk-navbar__locale-select"
                />
                <Button
                  variant="ghost"
                  size="sm"
                  icon={themeIcon}
                  label={themeLabel}
                  className="hf-navbar__theme-btn rk-navbar__theme-btn"
                  onClick={() => {
                    onToggleTheme?.();
                    closeDrawer();
                  }}
                />
              </div>

              {drawerActions && (
                <div className="hf-navbar__drawer-actions rk-navbar__drawer-actions">
                  {drawerActions({ close: closeDrawer })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default AppNavbar;
