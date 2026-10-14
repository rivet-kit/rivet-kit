export interface AppFooterLink {
  label: string;
  disabled?: boolean;
  onSelect: () => void;
  to?: string;
  href?: string;
}

export interface AppFooterColumn {
  title: string;
  links: AppFooterLink[];
}

export interface BaseAppFooterProps {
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
}
