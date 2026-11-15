import React from "react";
import type { AppFooterLink, AppFooterColumn, BaseAppFooterProps } from "@rivet-kit/core";
import Button from "./Button";
import InputText from "./InputText";
import HfIcon from "./HfIcon";

export type { AppFooterLink, AppFooterColumn };

export interface AppFooterProps extends BaseAppFooterProps {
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
    <footer className={`hf-footer rk-footer ${className}`.trim()}>
      <div className="hf-footer__inner rk-footer__inner">
        {/* Brand & Newsletter */}
        <div className="hf-footer__brand-col rk-footer__brand-col">
          <div className="hf-footer__brand rk-footer__brand">
            <img src={logoSrc} alt="" className="hf-footer__logo rk-footer__logo" />
            <span className="hf-footer__app-name rk-footer__app-name">{appName}</span>
          </div>
          <p className="hf-footer__tagline rk-footer__tagline">{tagline}</p>

          <form onSubmit={handleSubmit} className="hf-footer__newsletter rk-footer__newsletter">
            <label className="hf-footer__newsletter-label rk-footer__newsletter-label">
              {newsletterTitle}
            </label>
            <div className="hf-footer__newsletter-field rk-footer__newsletter-field">
              <InputText
                type="email"
                required
                placeholder={newsletterPlaceholder}
                value={newsletterEmail}
                disabled={isNewsletterSubmitting}
                onChange={(e) => onUpdateNewsletterEmail?.(e.target.value)}
                onFocus={onNewsletterFocus}
                className="hf-footer__newsletter-input rk-footer__newsletter-input"
              />
              <Button
                type="submit"
                loading={isNewsletterSubmitting}
                disabled={isNewsletterSubmitting}
                label={isNewsletterSubmitting ? newsletterSubmittingLabel : newsletterCta}
                variant="primary"
                size="md"
              />
            </div>
            {recaptcha && (
              <div className="hf-footer__recaptcha rk-footer__recaptcha">{recaptcha}</div>
            )}
          </form>
        </div>

        {/* 4 Columns Link Grid */}
        <div className="hf-footer__columns rk-footer__columns">
          {columns.map((col, cIdx) => (
            <div key={cIdx} className="hf-footer__column rk-footer__column">
              <h4 className="hf-footer__column-title rk-footer__column-title">{col.title}</h4>
              <ul className="hf-footer__links rk-footer__links">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <button
                      type="button"
                      disabled={link.disabled}
                      onClick={link.onSelect}
                      className="hf-footer__link rk-footer__link"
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
      <div className="hf-footer__bottom rk-footer__bottom">
        <div className="hf-footer__copyright rk-footer__copyright">
          <span>{copyrightText}</span>
          {appVersion && (
            <span className="hf-footer__version rk-footer__version">v{appVersion}</span>
          )}
        </div>
        <div className="hf-footer__socials rk-footer__socials">
          <a
            href="https://instagram.com/rivet_kit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={socialInstagramLabel}
            className="hf-footer__social-link rk-footer__social-link"
          >
            <HfIcon name="heart" size={18} />
          </a>
          <a
            href="https://github.com/rivet-kit"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={socialGithubLabel}
            className="hf-footer__social-link rk-footer__social-link"
          >
            <HfIcon name="code" size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;
