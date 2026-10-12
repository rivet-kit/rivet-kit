<script setup lang="ts">
/**
 * AppFooter — shared site footer for all Herbful frontend apps.
 *
 * Renders the Herbful brand + tagline, a newsletter signup form, a
 * 4-column link grid (title + list of clickable/disabled links per column),
 * and a bottom bar with a copyright line and the Instagram/GitHub social
 * icons (identical across apps, so hardcoded here). Also mounts a single
 * PrimeVue `<Toast/>` — matching the pre-extraction components, which each
 * owned the one `<Toast/>` instance their app's newsletter form reported
 * through.
 *
 * Purely presentational: it owns no newsletter-submission, routing, or
 * toast-triggering logic, and imports its `Button`/`InputText`/`Toast`
 * sibling components directly rather than relying on host-app global
 * registration, since apps register different ui-kit component subsets.
 * Each `columns[].links[].onSelect` callback is host-supplied and
 * already encodes that app's own internal-route/external-URL/anchor-scroll
 * navigation logic — this component only renders the link and invokes the
 * callback.
 *
 * Props:
 * - `appName` (string, required) — brand wordmark shown next to the logo.
 * - `tagline` (string, required) — italic tagline under the brand.
 * - `logoSrc` (string, optional, default `"/logo-mark.svg"`).
 * - `columns` (AppFooterColumn[], required) — the 4-column link grid; each
 *   column is a title + an ordered list of links.
 * - `newsletterTitle` / `newsletterPlaceholder` / `newsletterCta` /
 *   `newsletterSubmittingLabel` (string, required) — newsletter form copy.
 * - `newsletterEmail` (string, required) — current email input value
 *   (`v-model`-style: pair with `@update:newsletter-email`).
 * - `isNewsletterSubmitting` (boolean, optional, default `false`) —
 *   disables the input/button and swaps the CTA label while a submission is
 *   in flight.
 * - `copyrightText` (string, required) — fully-formatted copyright line
 *   (host interpolates the year before passing it in).
 * - `socialInstagramLabel` / `socialGithubLabel` (string, required) —
 *   aria-labels for the two fixed social icons.
 * - `appVersion` (string, optional) — deployment-drift check (VERSION-0,
 *   #230): rendered as a small "vX.Y.Z" badge next to the copyright line
 *   when provided (typically `import.meta.env.VITE_APP_VERSION`), omitted
 *   entirely otherwise (e.g. a local dev build with no version injected).
 *   Not translated — version numbers read the same in every locale.
 *
 * Emits:
 * - `update:newsletterEmail` (`value: string`) — fired on every keystroke in
 *   the email input; host is expected to use this as a `v-model`.
 * - `submit-newsletter` (no payload) — fired when the form is submitted and
 *   passes native HTML5 validity; host performs the actual async submission
 *   (and any captcha step) using its own `newsletterEmail`.
 * - `newsletter-focus` (no payload) — fired when the email input receives
 *   focus; host can use this to lazily prime a captcha widget.
 *
 * Slots:
 * - `recaptcha` — rendered directly below the newsletter form (e.g.
 *   marketing's reCAPTCHA widget + privacy note); omitted entirely by apps
 *   that don't need it.
 */
import { ref } from "vue";
import Button from "./Button.vue";
import InputText from "./InputText.vue";
import Toast from "./Toast.vue";

export interface AppFooterLink {
  label: string;
  disabled?: boolean;
  onSelect: () => void;
}

export interface AppFooterColumn {
  title: string;
  links: AppFooterLink[];
}

withDefaults(
  defineProps<{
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
  }>(),
  {
    logoSrc: "/logo-mark.svg",
    isNewsletterSubmitting: false,
    appVersion: undefined,
  },
);

const emit = defineEmits<{
  "update:newsletterEmail": [value: string];
  "submit-newsletter": [];
  "newsletter-focus": [];
}>();

const newsletterFormRef = ref<HTMLFormElement | null>(null);

function handleSubmit(): void {
  if (!newsletterFormRef.value?.reportValidity()) return;
  emit("submit-newsletter");
}
</script>

<template>
  <footer
    class="bg-[var(--hf-footer-bg)] border-t border-[var(--hf-footer-border-top)] backdrop-blur-lg"
  >
    <div class="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
      <!-- Brand section -->
      <div class="mb-12">
        <div class="flex items-center gap-2">
          <img :src="logoSrc" :alt="appName" class="w-7 h-7 flex-shrink-0" />
          <span class="text-lg font-bold text-[var(--hf-navbar-text)]">{{ appName }}</span>
        </div>
        <p class="text-sm italic text-[var(--hf-footer-muted)] mt-2 leading-relaxed">
          {{ tagline }}
        </p>
      </div>

      <!-- Newsletter section (before grid) -->
      <div id="footer-newsletter" class="mb-12 pb-12 border-b border-[var(--hf-footer-border-top)]">
        <h3
          class="text-xs font-semibold uppercase tracking-widest text-[var(--hf-footer-heading)] mb-4"
        >
          {{ newsletterTitle }}
        </h3>
        <form ref="newsletterFormRef" class="flex gap-2" @submit.prevent="handleSubmit">
          <InputText
            :model-value="newsletterEmail"
            type="email"
            required
            autocomplete="email"
            inputmode="email"
            :placeholder="newsletterPlaceholder"
            :disabled="isNewsletterSubmitting"
            class="flex-1 min-w-0 h-10 !rounded-xl !text-sm"
            @update:model-value="(v) => emit('update:newsletterEmail', String(v ?? ''))"
            @focus="emit('newsletter-focus')"
          />
          <Button
            type="submit"
            :label="isNewsletterSubmitting ? newsletterSubmittingLabel : newsletterCta"
            :disabled="isNewsletterSubmitting"
            class="h-10 shrink-0 !rounded-xl !font-semibold !text-sm !px-4"
          />
        </form>

        <slot name="recaptcha" />
      </div>

      <!-- Link grid -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
        <div v-for="column in columns" :key="column.title">
          <h4
            class="text-xs font-semibold uppercase tracking-widest text-[var(--hf-footer-heading)] mb-4 flex items-center gap-1.5"
          >
            <svg
              class="w-3 h-3 text-sage-500 dark:text-sage-400"
              viewBox="0 0 16 16"
              fill="currentColor"
            >
              <path d="M8 2C8 2 5 8 5 10C5 11.65 6.5 13 8 13C9.5 13 11 11.65 11 10C11 8 8 2 8 2Z" />
            </svg>
            {{ column.title }}
          </h4>
          <ul class="space-y-2">
            <li v-for="link in column.links" :key="link.label">
              <button
                type="button"
                :disabled="link.disabled"
                :class="
                  link.disabled
                    ? 'text-sm text-[var(--hf-footer-muted)] opacity-50 cursor-default pointer-events-none'
                    : 'text-sm text-[var(--hf-footer-link)] hover:text-[var(--hf-footer-link-hover)] transition-all duration-200 hover:translate-x-0.5'
                "
                @click="link.onSelect()"
              >
                {{ link.label }}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div
        class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between pt-8 border-t border-[var(--hf-footer-border-top)]"
      >
        <div class="flex items-center gap-2 text-xs text-[var(--hf-footer-copyright)]">
          <span>{{ copyrightText }}</span>
          <span
            v-if="appVersion"
            class="font-mono text-[10px] px-1.5 py-0.5 rounded-md bg-[var(--hf-trust-badge-bg)] border border-[var(--hf-trust-badge-border)] text-[var(--hf-footer-muted)]"
          >
            v{{ appVersion }}
          </span>
        </div>
        <div class="flex gap-3">
          <a
            href="https://instagram.com/herbfull_org"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="socialInstagramLabel"
            class="flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-[var(--hf-trust-badge-bg)] border border-[var(--hf-trust-badge-border)] hover:border-forest-500/50 dark:hover:border-forest-600/50 transition-colors duration-200"
          >
            <svg
              class="w-5 h-5 text-forest-600 dark:text-forest-300"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path
                d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm4.846-10.405c0 .795.645 1.44 1.44 1.44s1.44-.645 1.44-1.44-.645-1.44-1.44-1.44-1.44.645-1.44 1.44z"
              />
            </svg>
          </a>
          <a
            href="https://github.com/herbfull"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="socialGithubLabel"
            class="flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-[var(--hf-trust-badge-bg)] border border-[var(--hf-trust-badge-border)] hover:border-forest-500/50 dark:hover:border-forest-600/50 transition-colors duration-200"
          >
            <svg
              class="w-5 h-5 text-forest-600 dark:text-forest-300 fill-current"
              viewBox="0 0 24 24"
            >
              <path
                d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>

  <Toast />
</template>
