<!-- Apple-style project scene: a tall scroll track with a pinned frame.
     1. the text arrives centred on screen, line by line,
     2. it glides into the left column while the media opens up on the right
        (revealed from the middle outward, with a slight zoom),
     3. both hold side by side before the page moves on.
     JS writes only the phase variables; the mapping to transforms is the CSS below. -->
<script setup lang="ts">
import type { Project } from '~/data/content'

const props = defineProps<{ project: Project }>()
const { ui } = useContent()

const clipIndex = ref(0)
const clip = computed(() => props.project.videos![clipIndex.value]!)

const dialog = ref<HTMLDialogElement | null>(null)
const fullVideo = ref<HTMLVideoElement | null>(null)
function openFull() {
  dialog.value?.showModal()
  fullVideo.value?.play()
}

// How much scrolling each phase takes, in screens (1 = one viewport height)
const SCREENS = { intro: 0.6, move: 1.3, hold: 0.9 }
const MEDIA_LAG = 0.45 // the media starts opening this share into the move phase, once the text has made room
const total = SCREENS.intro + SCREENS.move + SCREENS.hold
const moveStart = SCREENS.intro / total
const moveEnd = (SCREENS.intro + SCREENS.move) / total
const mediaStart = (SCREENS.intro + SCREENS.move * MEDIA_LAG) / total
const trackLength = `calc(${total * 100}vh + 100vh - var(--header-h))`

const HEADER_H = 64
const root = ref<HTMLElement | null>(null)
const { active } = useScrollFrame(root, (el, r, vh) => {
  const track = r.height - (vh - HEADER_H)
  const p = track > 0 ? clamp((HEADER_H - r.top) / track) : 0
  el.style.setProperty('--pre', easeOut(range(p, 0, moveStart)).toFixed(4))
  el.style.setProperty('--move', easeInOut(range(p, moveStart, moveEnd)).toFixed(4))
  el.style.setProperty('--open', easeOut(range(p, mediaStart, moveEnd)).toFixed(4))
}, `(min-width: 64em) and (min-height: 42em) and ${MOTION}`)
</script>

<template>
  <article ref="root" class="story" :class="{ 'story--scroll': active }" :style="active ? { height: trackLength } : undefined">
    <div class="story__sticky">
      <div class="story__text">
        <!-- company projects lead with the company; the others with the project -->
        <p class="text-xs uppercase tracking-[0.14em] text-lavender" style="--i: 0">{{ project.logos ? ui.project + ' · ' + project.name : project.client }}<template v-if="project.period"> · {{ project.period }}</template></p>
        <h3 class="mt-3 font-display text-5xl leading-[1.02] text-cream" style="--i: 1">{{ project.logos ? project.client : project.name }}</h3>
        <p class="mt-4 leading-relaxed text-lavender" style="--i: 2">{{ project.description }}</p>
        <blockquote v-if="project.quote" class="mt-6 border-l-2 border-coral pl-4" style="--i: 3">
          <p class="font-display text-2xl italic leading-snug text-cream">{{ ui.quote.replace('{}', project.quote.text) }}</p>
          <footer class="mt-2 text-sm text-lavender">{{ project.quote.author }}, {{ project.quote.role }}<span v-if="project.quote.note" class="opacity-70"> · {{ project.quote.note }}</span></footer>
        </blockquote>
        <ul class="mt-6 flex flex-wrap gap-2" style="--i: 3">
          <li v-for="t in project.tech" :key="t" class="rounded-full bg-violet/60 px-3 py-1 text-sm text-cream">{{ t }}</li>
        </ul>
        <div v-if="project.links?.length || project.fullVideo" class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3" style="--i: 4">
          <button v-if="project.fullVideo" class="glow rounded-full bg-coral px-4 py-2 text-sm font-semibold text-night" @click="openFull">{{ ui.watchFull }}</button>
          <a v-for="l in project.links" :key="l.url" :href="l.url" target="_blank" rel="noopener noreferrer" class="text-sm font-medium text-coral hover:underline">{{ l.label }} ↗</a>
        </div>
      </div>
      <div class="story__stage">
        <!-- a still image keeps its own shape, so a screenshot is never cropped -->
        <div class="story__frame" :class="{ 'story__frame--fit': project.image && !project.video && !project.videos?.length }">
          <video v-if="project.videos?.length" :key="clip.src" :src="clip.src" :poster="clip.poster" autoplay muted loop playsinline aria-hidden="true" />
          <video v-else-if="project.video" :src="project.video" :poster="project.image ?? undefined" autoplay muted loop playsinline aria-hidden="true" />
          <img v-else-if="project.image" :src="project.image" :alt="project.name" :width="project.imageSize?.[0]" :height="project.imageSize?.[1]" loading="lazy" />
          <div v-else-if="project.logos?.length" class="story__logos">
            <img v-for="l in project.logos" :key="l.src" :src="l.src" :alt="l.alt" loading="lazy" />
          </div>
        </div>
        <!-- clip tabs: below the video on phones, where three labels do not fit over it;
             over its top left corner from tablet width up -->
        <div v-if="project.videos?.length" class="story__tabs mt-3 flex flex-wrap gap-2 sm:absolute sm:left-3 sm:top-3 sm:mt-0 sm:gap-1 sm:rounded-full sm:bg-night/70 sm:p-1 sm:backdrop-blur" role="tablist" :aria-label="ui.chooseClip">
          <button
            v-for="(v, i) in project.videos"
            :key="v.src"
            role="tab"
            :aria-selected="i === clipIndex"
            class="whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition"
            :class="i === clipIndex ? 'bg-coral text-night' : 'text-cream ring-1 ring-cream/20 hover:bg-cream/10 sm:ring-0'"
            @click="clipIndex = i"
          >{{ v.label }}</button>
        </div>
      </div>

    </div>

    <!-- Native <dialog>: Esc and the backdrop click close it; the video stops when it closes -->
    <dialog v-if="project.fullVideo" ref="dialog" :aria-label="project.name + ' – ' + ui.fullVideo" class="w-[min(64rem,92vw)] overflow-hidden rounded-2xl bg-night p-0 backdrop:bg-night/80 backdrop:backdrop-blur" @click.self="dialog?.close()" @close="fullVideo?.pause()">
      <video ref="fullVideo" :src="project.fullVideo" controls playsinline preload="none" class="block w-full" />
      <button class="absolute right-3 top-3 rounded-full bg-night/70 px-3 py-1 text-sm text-cream" :aria-label="ui.closeVideo" @click="dialog?.close()">✕</button>
    </dialog>
  </article>
</template>

<style scoped>
.story { position: relative; margin-top: 6rem; }
.story__sticky {
  display: grid;
  gap: 2rem;
  max-width: 88rem;
  margin-inline: auto;
  padding-inline: 1.5rem;
}
.story__stage { position: relative; min-width: 0; order: -1; } /* phones: media above the text */
.story__frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 1.5rem;
  background: var(--violet);
  box-shadow: 0 30px 80px rgb(8 6 40 / 0.6), 0 0 0 1px rgb(251 246 236 / 0.08);
}
.story__frame > :is(video, img) { display: block; width: 100%; height: 100%; object-fit: cover; }
.story__frame--fit { aspect-ratio: auto; }
.story__frame.story__frame--fit > img { height: auto; }
.story__text { min-width: 0; }
/* logos sit on a cream card so their own colours read as intended */
.story__logos {
  display: flex;
  height: 100%;
  align-items: center;
  justify-content: center;
  gap: 12%;
  padding: 12%;
  background: radial-gradient(circle at 50% 40%, #fff, #FBF6EC 70%);
}
.story__logos img { max-width: 70%; max-height: 45%; object-fit: contain; }
.story__logos img:only-child { max-width: 80%; max-height: 55%; }

@media (min-width: 64em) {
  /* text on the left, wide media on the right */
  .story__sticky {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
    gap: 3rem;
    align-items: center;
  }
  .story__stage { order: 0; }
}

/* ---- Enhanced: only while the scroll track is on (see the media query in the script) ---- */
.story--scroll { --pre: 0; --move: 0; --open: 0; margin-top: 2rem; }
.story--scroll .story__sticky {
  position: sticky;
  top: var(--header-h);
  height: calc(100dvh - var(--header-h));
}
/* Soft violet/coral glow: behind the text first, then it spreads to the media */
.story--scroll .story__sticky::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 50% 60% at calc(50% + 15% * var(--open)) 50%, rgb(57 48 160 / 0.6), transparent 70%),
    radial-gradient(ellipse 30% 35% at calc(55% + 15% * var(--open)) 64%, rgb(239 111 78 / 0.2), transparent 70%);
  opacity: calc(0.3 + 0.7 * var(--pre));
  pointer-events: none;
}
.story--scroll .story__text {
  /* Starts centred in the container (offset = half the media column + gap; the media
     column is 1.4x the text column), a bit larger, then glides into the left column */
  transform:
    translate3d(calc((1 - var(--move)) * (70% + 1.5rem)), 0, 0)
    scale(calc(1.08 - 0.08 * var(--move)));
  transform-origin: 50% 50%;
  z-index: 1;
}
/* Text lines arrive one after another while the scene pins (--i = order) */
.story--scroll .story__text > * {
  --e: clamp(0, calc(var(--pre) * 2 - var(--i, 0) * 0.18), 1);
  opacity: var(--e);
  transform: translate3d(0, calc((1 - var(--e)) * 1.5rem), 0);
}
/* Keyboard users can always reach the links */
.story--scroll .story__text:focus-within > * { opacity: 1; transform: none; }
/* The media opens up from its middle outward like a window, zooming in slightly */
.story--scroll .story__frame {
  clip-path: inset(calc((1 - var(--open)) * 50%) round calc(1.5rem + (1 - var(--open)) * 3rem));
  opacity: calc(var(--open) * 3);
  transform: translate3d(calc((1 - var(--open)) * 8%), 0, 0) scale(calc(0.9 + 0.1 * var(--open)));
}
/* the tabs sit outside the frame, so they fade in once it has opened */
.story--scroll .story__tabs { opacity: clamp(0, calc(var(--open) * 3 - 2), 1); }
.story--scroll .story__frame > :is(video, img) { transform: scale(calc(1.25 - 0.25 * var(--open))); }
</style>
