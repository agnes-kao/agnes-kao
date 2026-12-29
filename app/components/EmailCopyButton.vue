<script setup lang="ts">
import { SITE_CONTACT_EMAIL } from '~/utils/site'

const props = withDefaults(defineProps<{
  variant?: 'pill' | 'inline' | 'icon'
  label?: string
  pillClass?: string
}>(), {
  variant: 'pill',
  label: '',
  pillClass: 'border-navy/25 bg-white/90 px-5 py-2.5 text-xs font-semibold text-navy hover:border-navy hover:bg-white md:text-sm'
})

const isCopied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | null = null

const displayLabel = computed(() => {
  const text = props.label || SITE_CONTACT_EMAIL
  return text
})

const buttonAriaLabel = computed(() => {
  let label = `複製聯絡信箱 ${SITE_CONTACT_EMAIL}`

  if (isCopied.value) {
    label = '已複製聯絡信箱'
  }

  return label
})

const buttonTitle = computed(() => {
  let title = `點擊複製 ${SITE_CONTACT_EMAIL}`

  if (isCopied.value) {
    title = '已複製到剪貼簿'
  }

  return title
})

const wrapperClass = computed(() => {
  let className = 'inline-flex cursor-pointer items-center gap-2 whitespace-nowrap transition-colors'

  if (props.variant === 'pill') {
    className = `${className} rounded-full border ${props.pillClass}`
  } else if (props.variant === 'inline') {
    className = `${className} gap-1.5 text-xs font-medium text-navy-muted hover:text-navy`
  } else {
    className = `${className} text-navy-muted hover:text-navy`
  }

  return className
})

function fallbackCopy(text: string): boolean {
  let succeeded = false
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  textarea.style.pointerEvents = 'none'
  document.body.appendChild(textarea)
  textarea.select()

  try {
    succeeded = document.execCommand('copy')
  } catch {
    succeeded = false
  } finally {
    document.body.removeChild(textarea)
  }

  return succeeded
}

async function copyEmail(): Promise<void> {
  let copied = false

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(SITE_CONTACT_EMAIL)
      copied = true
    } catch {
      copied = fallbackCopy(SITE_CONTACT_EMAIL)
    }
  } else {
    copied = fallbackCopy(SITE_CONTACT_EMAIL)
  }

  if (copied) {
    isCopied.value = true

    if (resetTimer !== null) {
      clearTimeout(resetTimer)
    }

    resetTimer = setTimeout(() => {
      isCopied.value = false
      resetTimer = null
    }, 2000)
  }
}

onBeforeUnmount(() => {
  if (resetTimer !== null) {
    clearTimeout(resetTimer)
    resetTimer = null
  }
})
</script>

<template>
  <button
    type="button"
    :class="wrapperClass"
    :aria-label="buttonAriaLabel"
    :title="buttonTitle"
    @click="copyEmail"
  >
    <svg
      v-if="props.variant !== 'pill' && isCopied"
      class="h-4 w-4 shrink-0 text-accent-green"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
    <SocialIcon
      v-else
      name="mail"
      size-class="h-4 w-4 shrink-0 text-navy-muted"
    />

    <span v-if="props.variant !== 'icon'">
      {{ displayLabel }}
    </span>

    <template v-if="props.variant === 'pill'">
      <svg
        v-if="isCopied"
        class="h-3.5 w-3.5 shrink-0 text-accent-green"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <svg
        v-else
        class="h-3.5 w-3.5 shrink-0 text-navy-muted/70"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <rect x="9" y="9" width="13" height="13" rx="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
      </svg>
    </template>
  </button>
</template>
