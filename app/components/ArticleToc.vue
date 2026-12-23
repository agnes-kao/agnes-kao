<script setup lang="ts">
interface TocLink {
  id: string
  text: string
  depth: number
  children?: TocLink[]
}

const props = defineProps<{
  links: TocLink[]
}>()

const flatLinks = computed(() => {
  const collected: TocLink[] = []

  for (const item of props.links) {
    collected.push(item)
    if (item.children && item.children.length > 0) {
      for (const child of item.children) {
        collected.push(child)
      }
    }
  }

  return collected
})

const shouldRender = computed(() => {
  const hasEnoughHeadings = flatLinks.value.length >= 3
  return hasEnoughHeadings
})
</script>

<template>
  <template v-if="shouldRender">
    <!-- 手機版：內文上方折疊目錄 -->
    <details class="mb-8 rounded-xl border border-line bg-white px-4 py-3 lg:hidden">
      <summary class="cursor-pointer text-sm font-semibold text-navy">
        文章目錄
      </summary>
      <ul class="mt-3 space-y-2 border-t border-line pt-3 text-sm">
        <li
          v-for="link in flatLinks"
          :key="link.id"
          :class="link.depth >= 3 ? 'pl-4' : ''"
        >
          <a
            :href="`#${link.id}`"
            class="text-navy-muted transition-colors hover:text-navy"
          >
            {{ link.text }}
          </a>
        </li>
      </ul>
    </details>

    <!-- 桌面版：側邊 sticky 目錄 -->
    <aside class="hidden lg:block lg:w-56 lg:shrink-0">
      <div class="sticky top-24 rounded-xl border border-line bg-white/80 p-4">
        <p class="mb-3 text-xs font-semibold uppercase tracking-wider text-navy-muted">
          目錄
        </p>
        <ul class="space-y-2 text-sm">
          <li
            v-for="link in flatLinks"
            :key="link.id"
            :class="link.depth >= 3 ? 'pl-3' : ''"
          >
            <a
              :href="`#${link.id}`"
              class="block leading-snug text-navy-muted transition-colors hover:text-navy"
            >
              {{ link.text }}
            </a>
          </li>
        </ul>
      </div>
    </aside>
  </template>
</template>
