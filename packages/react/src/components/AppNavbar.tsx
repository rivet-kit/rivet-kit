import React, { useEffect, useState } from "react";
import Button from "./Button";
import Select from "./Select";
import HfIcon from "./HfIcon";

export interface AppNavbarLink {
  label: string;
  to?: string;
  href?: string;
  active?: boolean;
}

export interface AppNavbarLocaleOption {
  label: string;
  value: string;
}

export interface AppNavbarProps {
  homeTo: string;
  links?: AppNavbarLink[];
  locale: string;
  localeOptions: AppNavbarLocaleOption[];
  localeAriaLabel: string;
  themeIcon: string;
  themeLabel: string;
  brandName?: string;
  logoSrc?: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  compactMobile?: boolean;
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
  brandName = "Herbful",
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
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? "bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200/80 dark:border-gray-800/80 shadow-sm"
          : "bg-transparent"
      } ${className}`.trim()}
    >
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {leading}
          {logo ? (
            logo
          ) : (
            <a
              href={homeTo}
              className="flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-gray-900 dark:text-gray-100"
            >
              <img src={logoSrc} alt="" className="w-7 h-7" />
              <span>{brandName}</span>
            </a>
          )}
        </div>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.href ?? link.to ?? "#"}
              className={`text-sm font-medium transition-colors ${
                link.active
                  ? "text-emerald-600 dark:text-emerald-400 font-bold"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {!compactMobile && (
            <div className="hidden sm:flex items-center gap-2">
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
                aria-label={themeLabel}
                onClick={onToggleTheme}
              />
            </div>
          )}

          {actions && <div className="hidden md:flex items-center gap-2">{actions}</div>}

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer bg-transparent border-none"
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
