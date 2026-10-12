<script setup lang="ts">
/**
 * RecaptchaWidget — invisible Google reCAPTCHA v3 loader/executor.
 *
 * Lazily injects the Google reCAPTCHA v3 script (once, keyed by `siteKey`),
 * polls until `window.grecaptcha` is usable, and exposes an imperative
 * `execute()` method (via `defineExpose`) that resolves with a verification
 * token. Renders no visible UI (v3 has no visible checkbox) — only a hidden
 * anchor span when `siteKey` is set.
 *
 * Props:
 * - `siteKey` (string, required) — the reCAPTCHA v3 site key to load/execute.
 * - `action` (string, optional) — default reCAPTCHA action name passed to
 *   `execute()` when no action is supplied at call time (defaults to
 *   `"submit"`).
 *
 * Emits:
 * - `verify` (`token: string`) — fired with the token whenever `execute()`
 *   succeeds.
 * - `expire` — fired if `execute()` receives an empty token from grecaptcha.
 * - `error` — fired on script load failure, execution failure, or when
 *   `execute()`/`ensureReady()` is called without a usable grecaptcha.
 * - `ready` — fired the first time `window.grecaptcha` becomes usable.
 * - `unavailable` — fired if grecaptcha never becomes ready after 40 polling
 *   attempts (~6s).
 *
 * Exposed (via `defineExpose`, for parent `ref` access):
 * - `execute(action?: string): Promise<string>` — runs verification and
 *   resolves with the token (rejects/throws if unavailable).
 * - `ensureReady(): void` — proactively loads/polls the script without
 *   executing a challenge.
 *
 * Slots: none.
 */
import { onUnmounted } from "vue"

const props = defineProps<{ siteKey: string; action?: string }>()

const emit = defineEmits<{
  verify: [token: string]
  expire: []
  error: []
  ready: []
  unavailable: []
}>()

// Not a `declare global` augmentation on purpose: host apps (matrix-app,
// marketing, admin, growers) already declare their own broader
// `Window.grecaptcha` global (see each app's `vite-env.d.ts`, which also
// covers v2 `render`/`reset`); a second conflicting global declaration here
// would fail `vue-tsc` in every consumer with "Subsequent property
// declarations must have the same type." This local type + cast gives this
// file its own typed view of `window.grecaptcha` without touching the global.
interface GrecaptchaApi {
  ready(callback: () => void): void;
  execute(siteKey: string, options: { action: string }): Promise<string>;
}
type WindowWithGrecaptcha = Window & { grecaptcha?: GrecaptchaApi };
const win = window as WindowWithGrecaptcha;

const SCRIPT_ID = "google-recaptcha-api"
// Two separate timers on purpose: the script poller and execute()'s wait
// loop used to share one handle, so markReady()/markUnavailable() clearing
// the poller also cancelled execute()'s pending tick — leaving its promise
// unsettled forever (e.g. a form stuck submitting when an ad blocker makes
// the script fail to load).
let pollTimeoutId: number | undefined
let waitTimeoutId: number | undefined
let isReady = false
let isUnavailable = false

function clearPollTimeout() {
  if (pollTimeoutId !== undefined) {
    window.clearTimeout(pollTimeoutId)
    pollTimeoutId = undefined
  }
}

function markReady() {
  clearPollTimeout()
  if (isReady) return
  isReady = true
  isUnavailable = false
  emit("ready")
}

function markUnavailable() {
  clearPollTimeout()
  if (isUnavailable) return
  isReady = false
  isUnavailable = true
  emit("unavailable")
}

function waitForRecaptcha(attempt = 0) {
  const grecaptcha = win.grecaptcha
  if (grecaptcha?.execute && typeof grecaptcha.ready === "function") {
    grecaptcha.ready(() => {
      markReady()
    })
    return
  }

  if (attempt >= 40) {
    emit("error")
    markUnavailable()
    return
  }

  pollTimeoutId = window.setTimeout(() => {
    waitForRecaptcha(attempt + 1)
  }, 150)
}

function ensureReady() {
  if (!props.siteKey) return

  const grecaptcha = win.grecaptcha
  if (grecaptcha?.execute && typeof grecaptcha.ready === "function") {
    grecaptcha.ready(() => {
      markReady()
    })
    return
  }

  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement("script")
    script.id = SCRIPT_ID
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(props.siteKey)}`
    script.async = true
    script.defer = true
    script.onload = () => waitForRecaptcha()
    script.onerror = () => {
      emit("error")
      markUnavailable()
    }
    document.head.appendChild(script)
    return
  }

  waitForRecaptcha()
}

async function execute(action = props.action ?? "submit"): Promise<string> {
  if (!isReady) {
    ensureReady()
    await new Promise<void>((resolve, reject) => {
      const deadline = Date.now() + 6000
      const tick = () => {
        if (isReady) return resolve()
        if (isUnavailable || Date.now() > deadline)
          return reject(new Error("reCAPTCHA unavailable"))
        waitTimeoutId = window.setTimeout(tick, 100)
      }
      tick()
    })
  }

  const grecaptcha = win.grecaptcha
  if (!props.siteKey || !grecaptcha?.execute) {
    emit("error")
    throw new Error("reCAPTCHA is not ready")
  }

  try {
    const token = await grecaptcha.execute(props.siteKey, { action })
    if (!token) {
      emit("expire")
      throw new Error("reCAPTCHA returned an empty token")
    }
    emit("verify", token)
    return token
  } catch (error) {
    emit("error")
    throw error instanceof Error ? error : new Error("reCAPTCHA execution failed")
  }
}

defineExpose<{ execute(action?: string): Promise<string>; ensureReady(): void }>({
  ensureReady,
  execute,
})

onUnmounted(() => {
  clearPollTimeout()
  window.clearTimeout(waitTimeoutId)
})
</script>

<template>
  <span v-if="siteKey" class="recaptcha-v3-anchor" aria-hidden="true" />
</template>

<style scoped>
/* @layer components + :where() — see Button.vue's own comment for why this
   is required (Tailwind v4 layer ordering + Vue scoped-style specificity),
   the same reasoning applies verbatim here. */
@layer properties, theme, base, components, utilities;

@layer components {
:where(.recaptcha-v3-anchor) {
  display: none;
}
}
</style>
