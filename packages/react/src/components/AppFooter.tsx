import React from "react";
import Button from "./Button";
import InputText from "./InputText";
import HfIcon from "./HfIcon";

export interface AppFooterLink {
  label: string;
  disabled?: boolean;
  onSelect: () => void;
}

export interface AppFooterColumn {
  title: string;
  links: AppFooterLink[];
}

export interface AppFooterProps {
  appName: string;
  tagline: string;
  logoSrc?: string;
  columns: AppFooterColumn[];
  newsletterTitle: string;
  newsletterPlaceholder: string;
  newsletterCta: string;
  newsletterSubmittingLabel: string;
  newsletterEmail: string;
  isNewsletterSubmitting?: boolean;
  copyrightText: string;
  socialInstagramLabel: string;
  socialGithubLabel: string;
  appVersion?: string;
  onUpdateNewsletterEmail?: (val: string) => void;
  onSubmitNewsletter?: (e: React.FormEvent) => void;
  onNewsletterFocus?: () => void;
  recaptcha?: React.ReactNode;
  className?: string;
}

export const AppFooter: React.FC<AppFooterProps> = ({
  appName,
  tagline,
  logoSrc = "/logo-mark.svg",
  columns = [],
  newsletterTitle,
  newsletterPlaceholder,
  newsletterCta,
  newsletterSubmittingLabel,
  newsletterEmail,
  isNewsletterSubmitting = false,
  copyrightText,
  socialInstagramLabel,
  socialGithubLabel,
  appVersion,
  onUpdateNewsletterEmail,
  onSubmitNewsletter,
  onNewsletterFocus,
  recaptcha,
  className = "",
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitNewsletter?.(e);
  };

  return (
    <footer
      className={`border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 text-gray-700 dark:text-gray-300 pt-16 pb-12 ${className}`.trim()}
    >
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-5 gap-12">
        {/* Brand & Newsletter */}
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <img src={logoSrc} alt="" className="w-8 h-8" />
            <span className="font-extrabold text-xl tracking-tight text-gray-900 dark:text-gray-100">
              {appName}
            </span>
          </div>
          <p className="text-sm text-gray-500 italic">{tagline}</p>

          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
            <label className="text-xs font-semibold text-gray-600 dark:text-gray-400">
              {newsletterTitle}
            </label>
            <div className="flex gap-2">
              <InputText
                type="email"
                required
                placeholder={newsletterPlaceholder}
                value={newsletterEmail}
                disabled={isNewsletterSubmitting}
                onChange={(e) => onUpdateNewsletterEmail?.(e.target.value)}
                onFocus={onNewsletterFocus}
                className="flex-1 text-sm"
              />
              <Button
                type="submit"
                loading={isNewsletterSubmitting}
                label={isNewsletterSubmitting ? newsletterSubmittingLabel : newsletterCta}
                variant="primary"
                size="md"
              />
            </div>
            {recaptcha && <div className="mt-1">{recaptcha}</div>}
          </form>
        </div>

        {/* 4 Columns Link Grid */}
        <div className="md:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {columns.map((col, cIdx) => (
            <div key={cIdx} className="flex flex-col gap-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-gray-100">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2 list-none p-0 m-0">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <button
                      type="button"
                      disabled={link.disabled}
                      onClick={link.onSelect}
                      className="text-sm text-gray-500 hover:text-emerald-600 dark:hover:text-emerald-400 text-left bg-transparent border-none p-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-100 dark:border-gray-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
        <div className="flex items-center gap-2">
          <span>{copyrightText}</span>
          {appVersion && (
            <span className="px-1.5 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-[10px] font-mono">
              v{appVersion}
            </span>
          )}
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label={socialInstagramLabel}
            className="text-gray-400 hover:text-gray-600"
          >
            <HfIcon name="heart" size={18} />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            aria-label={socialGithubLabel}
            className="text-gray-400 hover:text-gray-600"
          >
            <HfIcon name="code" size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;
