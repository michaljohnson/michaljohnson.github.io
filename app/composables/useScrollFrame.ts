// Scroll-driven animation without a library: one rAF-throttled scroll listener calls
// `update` with the element's position, and `update` writes CSS variables.
// All the visual mapping (scale, translate, opacity) lives in CSS calc().
// `query` decides when the effect is on; when it doesn't match, the CSS fallback shows
// everything statically (phones, short screens, prefers-reduced-motion).

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v))
// where v sits between a and b, as 0..1
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a))
export const easeOut = (t: number) => 1 - (1 - t) ** 3
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

export const MOTION = '(prefers-reduced-motion: no-preference)'

export function useScrollFrame(
  el: Ref<HTMLElement | null>,
  update: (el: HTMLElement, rect: DOMRect, vh: number) => void,
  query = MOTION
) {
  const active = ref(false)
  let raf = 0

  const frame = () => {
    raf = 0
    if (active.value && el.value) update(el.value, el.value.getBoundingClientRect(), window.innerHeight)
  }
  const schedule = () => { if (!raf) raf = requestAnimationFrame(frame) }

  onMounted(() => {
    const mq = window.matchMedia(query)
    const sync = () => { active.value = mq.matches; nextTick(schedule) }
    mq.addEventListener('change', sync)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    sync()
    onBeforeUnmount(() => {
      mq.removeEventListener('change', sync)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(raf)
    })
  })

  return { active }
}
