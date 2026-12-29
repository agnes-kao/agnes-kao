<script setup lang="ts">
const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  close: []
}>()

const keyword = ref('')

const { data: workItems } = await useAsyncData('search-work', () =>
  queryCollection('work').order('order', 'ASC').all()
)

const { data: writingItems } = await useAsyncData('search-writing', () =>
  queryCollection('writing').order('date', 'DESC').all()
)

const normalizedKeyword = computed(() => keyword.value.trim().toLowerCase())

const matchedWork = computed(() => {
  const list = workItems.value ?? []
  const query = normalizedKeyword.value
  let result = list.filter(item => item.hasDetail).slice(0, 4)

  if (query.length > 0) {
    result = list.filter((item) => {
      const haystack = `${item.title} ${item.summary} ${item.tags.join(' ')}`.toLowerCase()
      const isMatch = haystack.includes(query) && item.hasDetail
      return isMatch
    })
  }

  return result
})

const matchedWriting = computed(() => {
  const list = writingItems.value ?? []
  const query = normalizedKeyword.value
  let result = list.slice(0, 4)

  if (query.length > 0) {
    result = list.filter((item) => {
      const haystack = `${item.title} ${item.summary} ${item.category} ${item.tags.join(' ')}`.toLowerCase()
      const isMatch = haystack.includes(query)
      return isMatch
    })
  }

  return result
})

function handleClose(): void {
  keyword.value = ''
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="props.open"
      class="fixed inset-0 z-50 flex items-start justify-center bg-navy/25 px-4 pt-20 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="全站搜尋"
      @click.self="handleClose"
    >
      <div class="w-full max-w-xl rounded-2xl border border-line bg-white p-5 shadow-lg">
        <div class="flex items-center gap-3 border-b border-line pb-3">
          <svg
            class="h-4 w-4 shrink-0 text-navy-muted"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            v-model="keyword"
            type="text"
            placeholder="搜尋作品、文章、標籤..."
            class="min-w-0 flex-1 bg-transparent text-sm text-navy outline-none placeholder:text-navy-muted/70"
            autofocus
          >
          <button
            type="button"
            class="shrink-0 whitespace-nowrap rounded-md px-2 py-1 text-xs text-navy-muted transition-colors hover:bg-ivory hover:text-navy"
            @click="handleClose"
          >
            關閉
          </button>
        </div>

        <div class="mt-4 max-h-96 space-y-5 overflow-y-auto pr-1">
          <section>
            <h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-navy-muted">
              Work
            </h3>
            <div v-if="matchedWork.length > 0" class="space-y-1.5">
              <NuxtLink
                v-for="item in matchedWork"
                :key="item.slug"
                :to="`/work/${item.slug}`"
                class="block rounded-xl px-3 py-2.5 transition-colors hover:bg-ivory"
                @click="handleClose"
              >
                <p class="text-sm font-medium text-navy">{{ item.title }}</p>
                <p class="mt-0.5 line-clamp-1 text-xs text-navy-muted">{{ item.summary }}</p>
              </NuxtLink>
            </div>
            <p v-else class="px-3 py-2 text-xs text-navy-muted">
              沒有符合的作品。
            </p>
          </section>

          <section>
            <h3 class="mb-2 text-xs font-semibold uppercase tracking-wider text-navy-muted">
              Writing
            </h3>
            <div v-if="matchedWriting.length > 0" class="space-y-1.5">
              <template v-for="item in matchedWriting" :key="item.slug">
                <a
                  v-if="item.externalUrl"
                  :href="item.externalUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="block rounded-xl px-3 py-2.5 transition-colors hover:bg-ivory"
                  @click="handleClose"
                >
                  <p class="text-sm font-medium text-navy">{{ item.title }} ↗</p>
                  <p class="mt-0.5 line-clamp-1 text-xs text-navy-muted">{{ item.summary }}</p>
                </a>
                <NuxtLink
                  v-else
                  :to="`/writing/${item.slug}`"
                  class="block rounded-xl px-3 py-2.5 transition-colors hover:bg-ivory"
                  @click="handleClose"
                >
                  <p class="text-sm font-medium text-navy">{{ item.title }}</p>
                  <p class="mt-0.5 line-clamp-1 text-xs text-navy-muted">{{ item.summary }}</p>
                </NuxtLink>
              </template>
            </div>
            <p v-else class="px-3 py-2 text-xs text-navy-muted">
              沒有符合的文章。
            </p>
          </section>
        </div>
      </div>
    </div>
  </Teleport>
</template>
