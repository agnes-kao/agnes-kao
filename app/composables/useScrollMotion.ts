export function useScrollReveal() {
  let observer: IntersectionObserver | null = null

  function observeTargets(): void {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      for (const el of targets) {
        el.classList.add('is-visible')
      }
    } else if (observer) {
      for (const el of targets) {
        observer.observe(el)
      }
    }
  }

  function refresh(): void {
    nextTick(() => {
      observeTargets()
    })
  }

  onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!prefersReduced && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
            } else {
              entry.target.classList.remove('is-visible')
            }
          }
        },
        {
          threshold: 0.08,
          rootMargin: '0px 0px -24px 0px'
        }
      )
    }

    observeTargets()
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
    observer = null
  })

  return {
    refresh
  }
}

export function useParallaxScroll(defaultMaxOffset = 28) {
  const scrollY = ref(0)
  let rafId = 0

  const updateScroll = (): void => {
    scrollY.value = window.scrollY
    rafId = 0
  }

  const handleScroll = (): void => {
    if (rafId === 0) {
      rafId = window.requestAnimationFrame(updateScroll)
    }
  }

  onMounted(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!prefersReduced) {
      updateScroll()
      window.addEventListener('scroll', handleScroll, { passive: true })
    }
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', handleScroll)
    if (rafId !== 0) {
      window.cancelAnimationFrame(rafId)
      rafId = 0
    }
  })

  function getParallaxStyle(factor: number, maxOffset = defaultMaxOffset): Record<string, string> {
    const rawOffset = scrollY.value * factor
    const clamped = Math.max(-maxOffset, Math.min(maxOffset, rawOffset))
    return {
      transform: `translate3d(0, ${clamped.toFixed(1)}px, 0)`
    }
  }

  return {
    getParallaxStyle
  }
}
