import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AppFooter, { type AppFooterProps } from "../../components/AppFooter";

const baseProps: AppFooterProps = {
  appName: "Rivet Suite",
  tagline: "Universal component ecosystem",
  logoSrc: "/custom-logo.svg",
  newsletterTitle: "Stay updated",
  newsletterPlaceholder: "user@example.com",
  newsletterCta: "Subscribe",
  newsletterSubmittingLabel: "Sending...",
  newsletterEmail: "test@example.com",
  isNewsletterSubmitting: false,
  copyrightText: "© 2026 Rivet Kit. All rights reserved.",
  appVersion: "1.2.0",
  socialInstagramLabel: "Visit Instagram",
  socialGithubLabel: "Visit GitHub",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", onSelect: vi.fn() },
        { label: "Changelog", disabled: true },
      ],
    },
    {
      title: "Community",
      links: [{ label: "Discord", onSelect: vi.fn() }],
    },
  ],
};

describe("React AppFooter", () => {
  it("renders brand info and tagline", () => {
    render(<AppFooter {...baseProps} />);
    expect(screen.getByText("Rivet Suite")).toBeDefined();
    expect(screen.getByText("Universal component ecosystem")).toBeDefined();
    const logo = document.querySelector(".hf-footer__logo");
    expect(logo?.getAttribute("src")).toBe("/custom-logo.svg");
  });

  it("handles newsletter interaction and submission", () => {
    const handleEmail = vi.fn();
    const handleSubmit = vi.fn();
    const handleFocus = vi.fn();

    render(
      <AppFooter
        {...baseProps}
        onUpdateNewsletterEmail={handleEmail}
        onSubmitNewsletter={handleSubmit}
        onNewsletterFocus={handleFocus}
        recaptcha={<span data-testid="recaptcha-widget">Captcha</span>}
      />,
    );

    expect(screen.getByTestId("recaptcha-widget")).toBeDefined();

    const input = screen.getByPlaceholderText("user@example.com");
    fireEvent.focus(input);
    expect(handleFocus).toHaveBeenCalledTimes(1);

    fireEvent.change(input, { target: { value: "hello@domain.org" } });
    expect(handleEmail).toHaveBeenCalledWith("hello@domain.org");

    const submitBtn = screen.getByRole("button", { name: "Subscribe" });
    fireEvent.click(submitBtn);
    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });

  it("renders submitting state correctly in newsletter", () => {
    render(<AppFooter {...baseProps} isNewsletterSubmitting={true} />);
    const input = screen.getByPlaceholderText("user@example.com");
    expect(input.hasAttribute("disabled")).toBe(true);

    const submitBtn = document.querySelector("button[type='submit']");
    expect(submitBtn?.className).toContain("hf-btn--loading");
    expect(screen.getByText("Sending...")).toBeDefined();
  });

  it("renders column links and triggers link onSelect", () => {
    render(<AppFooter {...baseProps} />);
    expect(screen.getByText("Product")).toBeDefined();
    expect(screen.getByText("Community")).toBeDefined();

    const featuresBtn = screen.getByRole("button", { name: "Features" });
    fireEvent.click(featuresBtn);
    expect(baseProps.columns?.[0].links[0].onSelect).toHaveBeenCalledTimes(1);

    const changelogBtn = screen.getByRole("button", { name: "Changelog" });
    expect(changelogBtn.hasAttribute("disabled")).toBe(true);
  });

  it("renders copyright, version, and social links", () => {
    render(<AppFooter {...baseProps} />);
    expect(screen.getByText("© 2026 Rivet Kit. All rights reserved.")).toBeDefined();
    expect(screen.getByText("v1.2.0")).toBeDefined();

    const instaLink = screen.getByLabelText("Visit Instagram");
    expect(instaLink.getAttribute("href")).toBe("https://instagram.com/rivet_kit");

    const ghLink = screen.getByLabelText("Visit GitHub");
    expect(ghLink.getAttribute("href")).toBe("https://github.com/rivet-kit");
  });
});
