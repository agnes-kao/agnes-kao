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
          <SocialIcon name="github" />
        </a>

        <a
          :href="`mailto:${SITE_CONTACT_EMAIL}`"
          class="transition-colors hover:text-navy"
          :aria-label="SITE_CONTACT_EMAIL"
        >
          <SocialIcon name="mail" />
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
