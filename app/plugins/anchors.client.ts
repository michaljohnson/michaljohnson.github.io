// In-page links (#work, #now, ...) scroll to their section without writing the
// #hash into the address bar, so a reload or a shared link starts at the top,
// with the hero. A link someone types or shares with a #hash on purpose still works.
//
// The scroll is our own animation instead of the browser's smooth scrolling: that one
// races across the long project scenes. Ours jumps to just short of the target and glides
// only that last quarter screen, easing in and out: the visitor lands softly, without
// flying past every project, and from either direction already sees the right section. It stops as soon as the visitor scrolls themselves.
// With reduced motion it jumps directly.
export default defineNuxtPlugin(() => {
  // a reload starts at the top instead of where the visitor last was
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
  if (!location.hash) window.scrollTo(0, 0)

  const still = window.matchMedia('(prefers-reduced-motion: reduce)')
  const ease = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2 // easeInOutCubic
  let raf = 0
  const stop = () => cancelAnimationFrame(raf)
  for (const e of ['wheel', 'touchstart', 'keydown']) window.addEventListener(e, stop, { passive: true })

  function glide(to: number) {
    stop()
    if (still.matches) return window.scrollTo({ top: to, behavior: 'instant' })
    // further away than the glide: jump to a quarter screen short of the target first
    const lead = window.innerHeight / 4
    if (Math.abs(to - window.scrollY) > lead) window.scrollTo({ top: to - Math.sign(to - window.scrollY) * lead, behavior: 'instant' })
    const from = window.scrollY
    const distance = to - from
    if (Math.abs(distance) < 2) return
    const duration = 600
    const start = performance.now()
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      window.scrollTo({ top: from + distance * ease(t), behavior: 'instant' })
      if (t < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
  }

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]')
    const target = link && document.getElementById(link.hash.slice(1))
    if (!target) return
    e.preventDefault()
    // land where the CSS scroll-margin says, so the header does not cover the heading
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
    glide(target.getBoundingClientRect().top + window.scrollY - margin)
    // move keyboard focus along, e.g. for the "Skip to content" link
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
    if (location.hash) history.replaceState(null, '', location.pathname + location.search)
  })
})
