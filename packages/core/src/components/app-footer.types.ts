/**
 * Navigation anchor link rendered within an AppFooter column.
 */
export interface AppFooterLink {
  /**
   * Visible label text for the link.
   */
  label: string;
  /**
   * Whether the link is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * Callback invoked when the footer link is selected.
   */
  onSelect: () => void;
  /**
   * Client-side router target path.
   */
  to?: string;
  /**
   * External destination URL.
   */
  href?: string;
}

/**
 * Column grouping of related links within an AppFooter.
 */
export interface AppFooterColumn {
  /**
   * Column section header title.
   */
  title: string;
  /**
   * Array of footer links belonging to this column.
   */
  links: AppFooterLink[];
}

/**
 * Contract specification for application Footer components across all framework adapters.
 */
export interface BaseAppFooterProps {
  /**
   * Application or product name.
   */
  appName: string;
  /**
   * Short tagline or motto displayed below the brand name.
   */
  tagline: string;
  /**
   * Image URL for the brand logo.
   */
  logoSrc?: string;
  /**
   * Navigation link columns rendered across the footer.
   */
  columns: AppFooterColumn[];
  /**
   * Title text for the newsletter subscription block.
   */
  newsletterTitle: string;
  /**
   * Placeholder string for the newsletter email input.
   */
  newsletterPlaceholder: string;
  /**
   * Call-to-action button text for the newsletter subscribe button.
   */
  newsletterCta: string;
  /**
   * Loading label displayed while a newsletter submission is in flight.
   */
  newsletterSubmittingLabel: string;
  /**
   * Bound newsletter email address string.
   */
  newsletterEmail: string;
  /**
   * Whether a newsletter submission request is currently loading.
   * @default false
   */
  isNewsletterSubmitting?: boolean;
  /**
   * Copyright notice text displayed in the bottom footer row.
   */
  copyrightText: string;
  /**
   * Accessible ARIA label for the Instagram social icon link.
   */
  socialInstagramLabel: string;
  /**
   * Accessible ARIA label for the GitHub social icon link.
   */
  socialGithubLabel: string;
  /**
   * Version badge string displayed alongside copyright notice.
   */
  appVersion?: string;
}
