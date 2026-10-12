/**
 * @herbful/ui-kit — Shared Vue 3 component layer for Herbful apps.
 *
 * This package owns the reusable UI primitives used across service apps without
 * depending on vendor component libraries.
 */

export {
  installHerbFullUi,
  useToast,
  toastStore,
} from './compat'

export {
  Accordion,
  AccordionContent,
  AccordionHeader,
  AccordionPanel,
  Avatar,
  Button,
  Card,
  Checkbox,
  Column,
  DataTable,
  Dialog,
  Drawer,
  InputNumber,
  InputText,
  Menu,
  Message,
  Paginator,
  RadioButton,
  Select,
  Slider,
  Tag,
  Textarea,
  Toast,
  ToggleSwitch,
} from './compat'

// ─── Data display ─────────────────────────────────────────────────────────────
export { default as HerbCard } from './components/HerbCard.vue'
export { default as SafetyBadge } from './components/SafetyBadge.vue'
export { default as PremiumBadge } from './components/PremiumBadge.vue'
export { default as MoodTag } from './components/MoodTag.vue'
export { default as SymptomTag } from './components/SymptomTag.vue'
export { default as CompoundBadge } from './components/CompoundBadge.vue'
export { default as ConcentrationRing } from './components/ConcentrationRing.vue'

// ─── Layout (navbar / footer) ──────────────────────────────────────────────────
export { default as AppNavbar } from './components/AppNavbar.vue'
export type { AppNavbarLink, AppNavbarLocaleOption } from './components/AppNavbar.vue'
export { default as AppFooter } from './components/AppFooter.vue'
export type { AppFooterLink, AppFooterColumn } from './components/AppFooter.vue'

// ─── Legal pages (#248) ────────────────────────────────────────────────────────
export { default as LegalDocument } from './components/LegalDocument.vue'
export { getLegalDocument, isOperatorComplete, isLegalLocale, LEGAL_OPERATOR } from './legal'
export type { LegalBlock, LegalLocale, LegalOperator, LegalPageKind, LegalSection } from './legal'
export type { LegalDocument as LegalDocumentContent } from './legal'

// ─── Utility ─────────────────────────────────────────────────────────────────
export { default as HfIcon } from './components/HfIcon.vue'
export type { IconName, IconToken } from './icons/icon.types'
export { default as AdBanner } from './components/AdBanner.vue'
export { default as HerbfulLogo } from './components/HerbfulLogo.vue'
export { default as RecaptchaWidget } from './components/RecaptchaWidget.vue'
export { default as StatsCard } from './components/StatsCard.vue'

// ─── Composables ────────────────────────────────────────────────────────────
export { useAppBreakpoints, APP_BREAKPOINTS } from './composables/useAppBreakpoints'
export type { AppBreakpoints } from './composables/useAppBreakpoints'

// ─── Theme ───────────────────────────────────────────────────────────────────
export { default as herbFullPreset } from './theme/herbFullPreset'
