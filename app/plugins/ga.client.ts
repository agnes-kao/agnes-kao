interface GaWindow extends Window {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

function stripHash(fullPath: string): string {
  const hashIndex = fullPath.indexOf('#')
  const normalized = hashIndex >= 0 ? fullPath.slice(0, hashIndex) : fullPath
  return normalized
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const measurementId = config.public.gaMeasurementId
  const hostname = window.location.hostname
  const isProductionHost = hostname === 'agnes-kao.cc'

  if (measurementId && isProductionHost) {
    const gaWindow = window as GaWindow
    const dataLayer = gaWindow.dataLayer ?? []
    gaWindow.dataLayer = dataLayer

    const gtag = function gtag(..._args: unknown[]): void {
      // gtag.js only accepts the Arguments object, not a plain Array from rest params
      // eslint-disable-next-line prefer-rest-params
      dataLayer.push(arguments)
    }
    gaWindow.gtag = gtag

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    document.head.appendChild(script)

    gtag('js', new Date())
    gtag('config', measurementId, {
      send_page_view: false
    })

    const router = useRouter()
    let lastTrackedPath = ''

    const sendPageView = (fullPath: string): void => {
      const trackPath = stripHash(fullPath)
      if (trackPath !== lastTrackedPath) {
        lastTrackedPath = trackPath
        gtag('event', 'page_view', {
          page_path: trackPath,
          page_title: document.title,
          page_location: new URL(trackPath, window.location.origin).href
        })
      }
    }

    sendPageView(router.currentRoute.value.fullPath)
    router.afterEach((to, _from, failure) => {
      if (!failure) {
        nextTick(() => {
          if (to.fullPath === router.currentRoute.value.fullPath) {
            sendPageView(to.fullPath)
          }
        })
      }
    })
  }
})
