// Page-wide scroll effects, opted into with data attributes in the templates:
//   data-reveal[="left"|"zoom"|"cascade"]  fades/slides in once when it enters the screen
//   data-words                              heading words light up one by one with scroll
//   data-parallax[="40"]                    drifts against the scroll by up to N px
//   data-sheen                              a bright band sweeps across the text with scroll
// One IntersectionObserver for reveals, one rAF-throttled scroll listener for the rest.
// With prefers-reduced-motion nothing moves: everything is simply shown.
export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    if (still) return
    root.classList.add('fx')

    // Reveals: elements revealed in the same batch get a small stagger
    const io = new IntersectionObserver((entries) => {
      let n = 0
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        el.style.transitionDelay = `${Math.min(n++, 4) * 90}ms` // capped, so long batches don't wait
        el.classList.add('is-visible')
        io.unobserve(el)
      }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 })
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      if (el.dataset.reveal === 'cascade') [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i)))
      io.observe(el)
    })

    // Split headings into word spans; the screen reader keeps the whole sentence
    const headings = [...document.querySelectorAll<HTMLElement>('[data-words]')].map((el) => {
      el.setAttribute('aria-label', el.textContent!.replace(/\s+/g, ' ').trim())
      const words: HTMLElement[] = []
      const walk = (node: Node) => {
        for (const child of [...node.childNodes]) {
          if (child.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment()
            for (const part of child.textContent!.split(/(\s+)/)) {
              if (!part) continue
              if (/^\s+$/.test(part)) { frag.append(' '); continue }
              const span = document.createElement('span')
              span.className = 'w'
              span.setAttribute('aria-hidden', 'true')
              span.textContent = part
              words.push(span)
              frag.append(span)
            }
            child.replaceWith(frag)
          } else if (child.nodeType === Node.ELEMENT_NODE) walk(child)
        }
      }
      walk(el)
      return { el, words }
    })
    const parallax = [...document.querySelectorAll<HTMLElement>('[data-parallax]')]
    const sheens = [...document.querySelectorAll<HTMLElement>('[data-sheen]')]

    const clamp = (v: number) => Math.min(1, Math.max(0, v))
    const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a))

    let queued = false
    const frame = () => {
      queued = false
      const vh = window.innerHeight
      root.classList.toggle('is-scrolled', window.scrollY > 8)
      // safety net for very fast scrolls: whatever is on screen and still hidden gets revealed
      for (const el of document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)')) {
        if (el.getBoundingClientRect().top < vh * 0.95) { el.classList.add('is-visible'); io.unobserve(el) }
      }
      for (const { el, words } of headings) {
        // 0 while the heading's top is low on screen (85%), 1 once it reaches 40%
        const t = range(el.getBoundingClientRect().top / vh, 0.85, 0.4)
        words.forEach((w, k) => {
          const start = (k / words.length) * 0.6
          w.style.setProperty('--w', range(t, start, start + 0.4).toFixed(3))
        })
      }
      for (const el of parallax) {
        const r = el.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) continue
        const c = (r.top + r.height / 2 - vh / 2) / vh // -0.5..0.5 around the centre
        el.style.setProperty('--par', `${(c * -(Number(el.dataset.parallax) || 40)).toFixed(1)}px`)
      }
      for (const el of sheens) {
        const r = el.getBoundingClientRect()
        if (r.bottom < 0 || r.top > vh) continue
        el.style.setProperty('--sheen', clamp((vh - r.top) / (vh + r.height)).toFixed(3))
      }
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frame) } }
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    queue()
  })
})
