<script setup lang="ts">
import { SITE_CONTACT_EMAIL, SITE_GITHUB_URL } from '~/utils/site'

function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="relative isolate overflow-hidden border-t border-line/70">
    <img
      src="/images/decor/footer-bg.svg"
      alt=""
      aria-hidden="true"
      class="pointer-events-none absolute inset-0 -z-10 h-full w-full select-none object-cover object-bottom"
    >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-8 md:px-10">
      <p class="text-xs text-navy-muted">
        Agnes Kao. &copy; 2026
      </p>

      <div class="flex items-center gap-4 text-navy-muted">
        <a
          :href="SITE_GITHUB_URL"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-navy"
          aria-label="GitHub"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
            />
          </svg>
        </a>

        <a
          :href="`mailto:${SITE_CONTACT_EMAIL}`"
          class="transition-colors hover:text-navy"
          :aria-label="SITE_CONTACT_EMAIL"
        >
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </a>

        <button
          type="button"
          class="transition-colors hover:text-navy"
          aria-label="回到頂端"
          @click="scrollToTop"
        >
          <svg
            class="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="m6 15 6-6 6 6" />
          </svg>
        </button>
      </div>
    </div>
  </footer>
</template>
