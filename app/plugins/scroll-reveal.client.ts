export default defineNuxtPlugin((nuxtApp) => {
  if (!import.meta.client) {
    return
  }

  let observer: IntersectionObserver | null = null

  const ensureObserver = () => {
    if (observer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue
          }

          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -8% 0px',
      },
    )
  }

  const observeSections = () => {
    ensureObserver()

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('section, footer, .new-ui-hero'),
    )

    sections.forEach((section, index) => {
      if (!section.classList.contains('reveal-section')) {
        section.classList.add('reveal-section')
        section.style.setProperty('--reveal-delay', `${Math.min(index * 60, 240)}ms`)
      }

      if (section.classList.contains('is-visible') || !observer) {
        return
      }

      observer.observe(section)
    })
  }

  nuxtApp.hook('page:finish', () => {
    window.requestAnimationFrame(observeSections)
  })

  window.requestAnimationFrame(observeSections)
})
