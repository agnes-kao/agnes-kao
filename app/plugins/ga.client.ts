interface GaWindow extends Window {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  const measurementId = config.public.gaMeasurementId
  const hostname = window.location.hostname
  const isProductionHost = hostname === 'agnes-kao.cc'

  if (measurementId && isProductionHost) {
    const gaWindow = window as GaWindow
    gaWindow.dataLayer = gaWindow.dataLayer ?? []
    gaWindow.gtag = function gtag(..._args: unknown[]): void {
      // gtag.js only accepts the Arguments object, not a plain Array from rest params
      // eslint-disable-next-line prefer-rest-params
      gaWindow.dataLayer?.push(arguments)
    }

    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    document.head.appendChild(script)

    gaWindow.gtag('js', new Date())
    gaWindow.gtag('config', measurementId, {
      send_page_view: false
    })

    const router = useRouter()
    let lastTrackedPath = ''

    const sendPageView = (path: string): void => {
      if (path !== lastTrackedPath) {
        lastTrackedPath = path
        gaWindow.gtag?.('event', 'page_view', {
          page_path: path,
          page_title: document.title,
          page_location: window.location.href
        })
      }
    }

    sendPageView(router.currentRoute.value.fullPath)
    router.afterEach((to) => {
      nextTick(() => {
        sendPageView(to.fullPath)
      })
    })
  }
})
