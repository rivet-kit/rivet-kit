<script setup lang="ts">
/**
 * AppFooter — shared site footer for frontend apps.
 */
import { ref } from "vue";
import Button from "./Button.vue";
import InputText from "./InputText.vue";
import HfIcon from "./HfIcon.vue";
import type { AppFooterLink, AppFooterColumn, BaseAppFooterProps } from "@rivet-kit/core";

export type { AppFooterLink, AppFooterColumn };

withDefaults(defineProps<BaseAppFooterProps>(), {
  logoSrc: "/logo-mark.svg",
  isNewsletterSubmitting: false,
  appVersion: undefined,
});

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
  <footer class="hf-footer rk-footer">
    <div class="hf-footer__inner rk-footer__inner">
      <!-- Brand & Newsletter -->
      <div class="hf-footer__brand-col rk-footer__brand-col">
        <div class="hf-footer__brand rk-footer__brand">
          <img :src="logoSrc" :alt="appName" class="hf-footer__logo rk-footer__logo" />
          <span class="hf-footer__app-name rk-footer__app-name">{{ appName }}</span>
        </div>
        <p class="hf-footer__tagline rk-footer__tagline">{{ tagline }}</p>

        <form
          ref="newsletterFormRef"
          class="hf-footer__newsletter rk-footer__newsletter"
          @submit.prevent="handleSubmit"
        >
          <label class="hf-footer__newsletter-label rk-footer__newsletter-label">{{
            newsletterTitle
          }}</label>
          <div class="hf-footer__newsletter-field rk-footer__newsletter-field">
            <InputText
              :model-value="newsletterEmail"
              type="email"
              required
              autocomplete="email"
              inputmode="email"
              :placeholder="newsletterPlaceholder"
              :disabled="isNewsletterSubmitting"
              class="hf-footer__newsletter-input rk-footer__newsletter-input"
              @update:model-value="(v) => emit('update:newsletterEmail', String(v ?? ''))"
              @focus="emit('newsletter-focus')"
            />
            <Button
              type="submit"
              :loading="isNewsletterSubmitting"
              :label="isNewsletterSubmitting ? newsletterSubmittingLabel : newsletterCta"
              :disabled="isNewsletterSubmitting"
              variant="primary"
              size="md"
            />
          </div>
          <div v-if="$slots.recaptcha" class="hf-footer__recaptcha rk-footer__recaptcha">
            <slot name="recaptcha" />
          </div>
        </form>
      </div>

      <!-- 4 Columns Link Grid -->
      <div class="hf-footer__columns rk-footer__columns">
        <div
          v-for="column in columns"
          :key="column.title"
          class="hf-footer__column rk-footer__column"
        >
          <h4 class="hf-footer__column-title rk-footer__column-title">{{ column.title }}</h4>
          <ul class="hf-footer__links rk-footer__links">
            <li v-for="link in column.links" :key="link.label">
              <button
                type="button"
                :disabled="link.disabled"
                class="hf-footer__link rk-footer__link"
                @click="link.onSelect()"
              >
                {{ link.label }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="hf-footer__bottom rk-footer__bottom">
      <div class="hf-footer__copyright rk-footer__copyright">
        <span>{{ copyrightText }}</span>
        <span v-if="appVersion" class="hf-footer__version rk-footer__version"
          >v{{ appVersion }}</span
        >
      </div>
      <div class="hf-footer__socials rk-footer__socials">
        <a
          href="https://instagram.com/rivet_kit"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="socialInstagramLabel"
          class="hf-footer__social-link rk-footer__social-link"
        >
          <HfIcon name="heart" :size="18" />
        </a>
        <a
          href="https://github.com/rivet-kit"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="socialGithubLabel"
          class="hf-footer__social-link rk-footer__social-link"
        >
          <HfIcon name="code" :size="18" />
        </a>
      </div>
    </div>
  </footer>
</template>
