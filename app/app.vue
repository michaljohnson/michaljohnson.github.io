<script setup lang="ts">
import { locales } from '~/data/content'

const lang = useLocale()
const { ui, role, affiliation, description, about, robots, robotsSoon, awards, projects, publications, now, certifications, beyond, skills } = useContent()

const config = useRuntimeConfig()
const profile = {
  name: config.public.name,
  email: config.public.email,
  github: config.public.github,
  linkedin: config.public.linkedin,
  orcid: config.public.orcid
}
const [firstName, ...rest] = (profile.name || '').split(' ')
const lastName = rest.join(' ')

const stories = projects

const sections = (['work', 'about', 'now', 'publications', 'contact'] as const).map(id => ({ id, label: ui.nav[id] }))
const menuOpen = ref(false)

// The hero is a pinned scroll track: the first part turns the brain into the robot,
// the last part zooms the text out and fades it before the page moves on
const hero = ref<HTMLElement | null>(null)
const morph = ref(0)
const { active: heroScroll } = useScrollFrame(hero, (el, r, vh) => {
  const p = clamp(-r.top / Math.max(1, r.height - vh))
  morph.value = range(p, 0.05, 0.65)
  el.style.setProperty('--hp', range(p, 0.8, 1).toFixed(4))
})

const siteUrl = config.public.siteUrl
const current = locales.find(l => l.code === lang)!
useHead({
  htmlAttrs: { lang },
  title: `${profile.name} – ${role}`,
  link: [
    { rel: 'canonical', href: siteUrl + current.path },
    // tells search engines the three pages are the same content in other languages
    ...locales.map(l => ({ rel: 'alternate', hreflang: l.code, href: siteUrl + l.path })),
    { rel: 'alternate', hreflang: 'x-default', href: siteUrl + '/' },
    // the SVG monogram for modern browsers, the .ico for old ones, the PNG for iPhone home screens
    { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }
  ]
})

// Open Graph: the preview card LinkedIn and messengers show when the link is shared
useSeoMeta({
  description,
  ogTitle: `${profile.name} – ${role}`,
  ogDescription: description,
  ogUrl: siteUrl + current.path,
  ogLocale: current.og,
  ogImage: siteUrl + '/og-image.jpg',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image',
  ogType: 'website'
})
</script>

<template>
  <div class="min-h-screen bg-night text-cream antialiased">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-coral focus:px-3 focus:py-2 focus:text-night">{{ ui.skip }}</a>

    <!-- Navigation -->
    <header class="site-header fixed inset-x-0 top-0 z-50 h-16 border-b border-transparent backdrop-blur-md transition-colors duration-300">
      <div class="mx-auto flex h-full max-w-6xl items-center justify-between px-6">
        <a href="#top" :aria-label="profile.name + ', ' + ui.toTop">
          <SiteLogo class="h-10 w-auto" />
        </a>
        <div class="flex items-center gap-4 md:gap-8">
          <nav class="hidden gap-8 text-sm md:flex">
            <a v-for="s in sections" :key="s.id" :href="'#' + s.id" class="text-lavender transition hover:text-cream">{{ s.label }}</a>
          </nav>
          <!-- plain links, so switching loads the other page; each name in its own language -->
          <nav class="flex gap-1 text-xs font-semibold tracking-wider" :aria-label="ui.language">
            <a
              v-for="l in locales"
              :key="l.code"
              :href="l.path"
              :hreflang="l.code"
              :lang="l.code"
              :title="l.name"
              :aria-current="l.code === lang ? 'page' : undefined"
              class="rounded-full px-2 py-1 transition"
              :class="l.code === lang ? 'bg-cream/15 text-cream' : 'text-lavender hover:text-cream'"
            >{{ l.label }}</a>
          </nav>
          <button class="p-1 text-lavender md:hidden" :aria-label="ui.menu" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
            <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path v-if="menuOpen" stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
              <path v-else stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      <nav v-if="menuOpen" class="flex flex-col items-center gap-4 border-t border-cream/10 bg-night px-6 py-4 text-sm md:hidden">
        <a v-for="s in sections" :key="s.id" :href="'#' + s.id" class="text-lavender hover:text-cream" @click="menuOpen = false">{{ s.label }}</a>
      </nav>
    </header>

    <!-- Hero -->
    <section id="top" ref="hero" class="hero relative" :class="heroScroll ? 'h-[230vh]' : ''">
      <div class="sticky top-0 flex min-h-[100dvh] items-center overflow-hidden pt-16">
      <div class="hero__glow" aria-hidden="true" />
      <div class="hero__brain absolute inset-y-0 right-0 w-full opacity-40 md:w-[58%] md:opacity-100">
        <HeroBrain :morph="morph" />
      </div>
      <div class="hero__inner relative mx-auto w-full max-w-6xl px-6">
        <p class="text-xs uppercase tracking-[0.14em] text-lavender">{{ ui.location }} · {{ affiliation }}</p>
        <h1 class="mt-4 max-w-xl font-display text-[clamp(4rem,2rem+8vw,9.5rem)] leading-[0.88] tracking-tight">
          {{ firstName }} <span class="italic text-sun" data-sheen>{{ lastName }}</span>
        </h1>
        <p class="mt-6 max-w-xl text-xl leading-relaxed text-lavender md:text-2xl">
          {{ ui.hero[0] }} <span class="text-cream">{{ ui.hero[1] }}</span> {{ ui.hero[2] }}
          <span class="text-coral">{{ ui.hero[3] }}</span>
        </p>
        <div class="mt-10 flex flex-wrap gap-3">
          <a href="#contact" class="glow rounded-full bg-coral px-6 py-3 font-semibold text-night">{{ ui.getInTouch }}</a>
          <a href="#work" class="glow-soft rounded-full border border-cream/25 px-6 py-3 font-semibold">{{ ui.seeWork }}</a>
        </div>
      </div>
      <a href="#work" class="absolute bottom-8 left-1/2 -translate-x-1/2 text-lavender transition hover:text-cream" :aria-label="ui.scrollToWork">
        <svg class="h-6 w-6 animate-bounce" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6" /></svg>
      </a>
      </div>
    </section>

    <main id="main">
      <!-- Beyond the lab: the personal part, with the portrait -->
      <section class="bg-cream py-28 text-night">
        <div class="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[0.8fr_1.4fr] md:gap-16">
          <figure class="portrait relative mx-auto w-full max-w-sm" data-reveal="zoom">
            <img src="/portrait.jpg" :alt="profile.name" width="579" height="724" loading="lazy" class="relative z-[1] aspect-[4/5] w-full rounded-[2rem] object-cover shadow-[0_30px_70px_rgb(20_17_89/0.25)]" />
            <!-- coral and sun shapes peeking out behind the photo -->
            <span class="absolute -bottom-5 -right-5 h-2/3 w-2/3 rounded-[2rem] bg-coral" aria-hidden="true" />
            <span class="absolute -left-4 -top-4 h-20 w-20 rounded-full bg-sun" aria-hidden="true" />
          </figure>
          <div>
            <div data-parallax="30">
              <p class="text-xs uppercase tracking-[0.14em] text-coral-ink">{{ ui.beyond }}</p>
              <h2 data-words class="mt-4 font-display text-[clamp(2.75rem,1.6rem+3.6vw,5rem)] leading-[1.02]">{{ beyond.heading }}</h2>
            </div>
            <div data-reveal>
              <p class="mt-8 max-w-xl text-lg leading-relaxed text-dusk">{{ beyond.text }}</p>
            </div>
            <h3 class="mt-12 text-xs uppercase tracking-[0.14em] text-dusk">{{ ui.awards }}</h3>
            <ul class="mt-4 grid max-w-xl gap-3 sm:grid-cols-2" data-reveal="cascade">
              <li v-for="a in awards" :key="a.title">
                <component :is="a.url ? 'a' : 'div'" :href="a.url" :target="a.url && '_blank'" :rel="a.url && 'noopener noreferrer'" class="award block h-full rounded-2xl border border-night/10 bg-white/60 p-5">
                  <p class="text-xs uppercase tracking-[0.14em] text-coral-ink">{{ a.date }}</p>
                  <p class="mt-1 font-display text-2xl leading-tight">{{ a.title }}<span v-if="a.url" class="award__arrow ml-1 text-xl text-coral-ink" aria-hidden="true">↗</span></p>
                  <p class="mt-1 text-sm text-dusk">{{ a.detail }}</p>
                </component>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Work: the scroll stories -->
      <section id="work" class="scroll-mt-16 pb-24 pt-32">
        <div class="mx-auto max-w-6xl px-6" data-parallax>
          <p class="text-xs uppercase tracking-[0.14em] text-coral">{{ ui.work.eyebrow }}</p>
          <h2 data-words class="mt-3 max-w-3xl font-display text-[clamp(2.75rem,1.6rem+3.6vw,5rem)] leading-[1.02]">
            {{ ui.work.heading }} <span class="italic text-sun" data-sheen>{{ ui.work.highlight }}</span>
          </h2>
        </div>

        <ProjectStory v-for="p in stories" :key="p.name" :project="p" />

      </section>

      <!-- About: the first light section -->
      <section id="about" class="scroll-mt-16 bg-cream py-32 text-night">
        <div class="mx-auto max-w-6xl px-6">
          <p class="text-xs uppercase tracking-[0.14em] text-coral-ink">{{ ui.aboutMe }}</p>
          <RevealText :text="about" class="mt-6 max-w-4xl font-display text-[clamp(2rem,1.3rem+2.4vw,3.5rem)] leading-[1.1]" />

          <div class="mt-20 grid gap-12 md:grid-cols-2">
            <div>
              <h3 class="text-xs uppercase tracking-[0.14em] text-dusk">{{ ui.robots }}</h3>
              <ul class="mt-4 flex flex-wrap gap-2" data-reveal="cascade">
                <li v-for="r in robots" :key="r" class="rounded-full bg-night px-4 py-1.5 text-sm text-cream">{{ r }}</li>
                <li v-for="r in robotsSoon" :key="r" class="rounded-full border border-dashed border-night/30 px-4 py-1.5 text-sm text-dusk" >{{ r }} <span class="text-xs opacity-80">· {{ ui.robotsFrom }}</span></li>
              </ul>
            </div>
            <dl class="grid gap-4" data-reveal="cascade">
              <div v-for="s in skills" :key="s.label" class="grid grid-cols-[8rem_1fr] gap-4 border-b border-night/10 pb-3">
                <dt class="text-sm font-semibold">{{ s.label }}</dt>
                <dd class="text-sm text-dusk">{{ s.items }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <!-- Now: only what is current; the full CV is on LinkedIn -->
      <section id="now" class="scroll-mt-16 border-t border-night/10 bg-cream py-32 text-night">
        <div class="mx-auto max-w-6xl px-6">
          <p class="text-xs uppercase tracking-[0.14em] text-coral-ink">{{ ui.now.eyebrow }}</p>
          <h2 data-words class="mt-3 font-display text-6xl">{{ ui.now.heading }} <em class="text-coral-ink">{{ ui.now.highlight }}</em></h2>
          <ul class="mt-12 grid gap-4 md:grid-cols-2" data-reveal="cascade">
            <li v-for="n in now" :key="n.title" class="rounded-2xl border border-night/10 bg-white/60 p-6">
              <p class="text-sm text-dusk">{{ n.period }}<span v-if="n.upcoming" class="ml-2 rounded-full bg-night/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wider">{{ n.upcoming }}</span></p>
              <p class="mt-1 font-display text-3xl leading-tight">{{ n.title }}</p>
              <!-- an upcoming role shows a blurred stand-in; the real name is not in the page at all -->
              <p v-if="n.upcoming" class="mt-1 select-none text-sm font-medium text-violet blur-[5px]" aria-hidden="true">Xxxxxxxxxx Xxxxxxxx Xxx</p>
              <p v-else class="mt-1 text-sm font-medium text-violet">{{ n.org }}</p>
              <p v-if="n.links?.length" class="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold text-coral-ink">
                <a v-for="l in n.links" :key="l.url" :href="l.url" target="_blank" rel="noopener noreferrer" class="hover:underline">{{ l.label }} ↗</a>
              </p>
            </li>
          </ul>
          <!-- Publications and certifications: plain lists in the same style -->
          <h3 id="publications" class="mt-16 scroll-mt-24 text-xs uppercase tracking-[0.14em] text-dusk">{{ ui.publications }}</h3>
          <ul class="mt-4" data-reveal="cascade">
            <li v-for="pub in publications" :key="pub.title" class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-night/10 py-5">
              <span class="max-w-3xl">
                <span class="block font-display text-2xl leading-tight">{{ pub.title }}</span>
                <span class="mt-1 block text-sm text-dusk">
                  <template v-for="(a, i) in pub.authors" :key="a"><span :class="i === 0 ? 'font-semibold text-night' : ''">{{ a }}</span><template v-if="i < pub.authors.length - 1">, </template></template>
                </span>
              </span>
              <span class="flex items-baseline gap-4 text-sm text-dusk">
                {{ pub.venue }} · {{ pub.date }}
                <a v-for="l in pub.links" :key="l.url" :href="l.url" target="_blank" rel="noopener noreferrer" class="whitespace-nowrap font-semibold text-coral-ink hover:underline">{{ l.label }} ↗</a>
              </span>
            </li>
          </ul>
          <h3 class="mt-16 text-xs uppercase tracking-[0.14em] text-dusk">{{ ui.certifications }}</h3>
          <ul class="mt-4" data-reveal="cascade">
            <li v-for="c in certifications" :key="c.name" class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-night/10 py-4">
              <span class="font-display text-2xl leading-tight">{{ c.name }}</span>
              <span class="flex items-baseline gap-4 text-sm text-dusk">
                {{ c.issuer }} · {{ c.date }}
                <a v-if="c.pdf" :href="c.pdf" target="_blank" rel="noopener" class="font-semibold text-coral-ink hover:underline">{{ ui.certificate }} ↗</a>
              </span>
            </li>
          </ul>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="relative scroll-mt-16 overflow-hidden py-32">
        <div class="hero__glow" aria-hidden="true" />
        <div class="relative mx-auto max-w-6xl px-6 text-center">
          <p class="text-xs uppercase tracking-[0.14em] text-coral">{{ ui.contact.eyebrow }}</p>
          <h2 data-words class="mx-auto mt-4 max-w-4xl font-display text-[clamp(3rem,1.6rem+4.6vw,6.5rem)] leading-[1]">
            {{ ui.contact.heading }} <span class="italic text-sun" data-sheen>{{ ui.contact.highlight }}</span>
          </h2>
          <div class="mt-10 flex flex-wrap justify-center gap-3" data-reveal="zoom">
            <a v-if="profile.email" :href="'mailto:' + profile.email" class="glow grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full bg-coral text-night" :aria-label="ui.contact.email" :title="ui.contact.email">
              <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>
            </a>
            <!-- without an email address, LinkedIn is the way to reach me, so it gets the main button -->
            <a v-if="profile.linkedin" :href="'https://' + profile.linkedin" target="_blank" rel="noopener noreferrer" class="rounded-full px-6 py-3 font-semibold" :class="profile.email ? 'glow-soft border border-cream/25' : 'glow bg-coral text-night'">LinkedIn ↗</a>
            <a v-if="profile.github" :href="'https://' + profile.github" target="_blank" rel="noopener noreferrer" class="glow-soft rounded-full border border-cream/25 px-6 py-3 font-semibold">GitHub ↗</a>
            <a v-if="profile.orcid" :href="'https://orcid.org/' + profile.orcid" target="_blank" rel="noopener noreferrer" class="glow-soft rounded-full border border-cream/25 px-6 py-3 font-semibold">ORCID ↗</a>
          </div>
        </div>
      </section>
    </main>

    <footer class="border-t border-cream/10 py-8 text-center text-sm text-lavender">
      © {{ profile.name }} 2026
    </footer>
  </div>
</template>

<style>
/* Served from our own domain instead of Google Fonts, so visitors' IPs are not sent to Google */
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400 800;
  font-display: swap;
  src: url('/fonts/inter-latin.woff2') format('woff2');
}
/* Headlines. SIL Open Font License, see /fonts/OFL-instrument-serif.txt */
@font-face {
  font-family: 'Instrument Serif';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url('/fonts/instrument-serif-latin.woff2') format('woff2');
}
@font-face {
  font-family: 'Instrument Serif';
  font-style: italic;
  font-weight: 400;
  font-display: swap;
  src: url('/fonts/instrument-serif-latin-italic.woff2') format('woff2');
}

:root {
  --header-h: 4rem;
  --violet: #3930A0;
  --ease-out: cubic-bezier(0.19, 1, 0.22, 1);
}

html {
  font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
  background: #141159;
}
/* anchor links glide with their own animation: app/plugins/anchors.client.ts */

/* Violet and coral light behind the hero and contact */
.hero__glow {
  position: absolute;
  inset: -15%;
  background:
    radial-gradient(ellipse 50% 60% at 75% 30%, rgb(57 48 160 / 0.7), transparent 70%),
    radial-gradient(ellipse 30% 40% at 85% 70%, rgb(239 111 78 / 0.22), transparent 70%);
  pointer-events: none;
}
/* the light slowly drifts, so the background is never completely still */
@media (prefers-reduced-motion: no-preference) {
  .hero__glow { animation: drift 18s ease-in-out infinite alternate; }
}
@keyframes drift {
  0% { translate: 0 0; rotate: 0deg; }
  50% { translate: -5vw 4vh; rotate: 6deg; }
  100% { translate: 3vw -3vh; rotate: -4deg; }
}

/* ---- Scroll effects (app/plugins/fx.client.ts adds .fx to <html> only when motion is allowed) ---- */
.site-header { background: rgb(20 17 89 / 0.35); }
.is-scrolled .site-header { background: rgb(20 17 89 / 0.85); border-color: rgb(251 246 236 / 0.1); }

.fx [data-reveal] {
  opacity: 0;
  transform: translate3d(0, 2.5rem, 0);
  filter: blur(6px);
  transition: opacity 0.9s var(--ease-out), transform 0.9s var(--ease-out), filter 0.9s var(--ease-out);
}
.fx [data-reveal="left"] { transform: translate3d(-3rem, 0, 0); }
.fx [data-reveal="zoom"] { transform: scale(0.85); }
.fx [data-reveal].is-visible { opacity: 1; transform: none; filter: none; }
/* cascade: the container stays, its children rise one after another */
.fx [data-reveal="cascade"] { opacity: 1; transform: none; filter: none; }
.fx [data-reveal="cascade"] > * {
  opacity: 0;
  transform: translate3d(0, 2rem, 0) scale(0.96);
  transition: opacity 0.8s var(--ease-out), transform 0.8s var(--ease-out);
  transition-delay: calc(var(--i, 0) * 90ms);
}
.fx [data-reveal="cascade"].is-visible > * { opacity: 1; transform: none; }

/* Heading words light up with scroll; 0.15 floor so the line is never invisible */
.fx [data-words] .w { opacity: calc(0.15 + 0.85 * var(--w, 0)); display: inline-block; transform: translate3d(0, calc((1 - var(--w, 0)) * 0.4em), 0); }
.fx [data-parallax] { translate: 0 var(--par, 0px); }

/* Sheen: a bright band sweeps across the text as it scrolls through the screen */
.fx [data-sheen] {
  background-image: linear-gradient(100deg, #F6CB73 0%, #F6CB73 40%, #FFF4DA 50%, #F6CB73 60%, #F6CB73 100%);
  background-size: 300% 100%;
  background-position: calc(var(--sheen, 0) * 100%) 0;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  /* the gold only shows where the background is, and the background ends at the text box.
     Italic letters reach past it (the tail of the J), so the box is padded out on every side
     and the side margins take the padding back, so the text does not move */
  padding: 0.1em 0.15em 0.3em;
  margin-inline: -0.15em;
}
/* inside a sheen the words must stay plain inline text: background-clip:text on the parent
   only paints its own inline text, so word boxes (inline-block) would turn invisible */
.fx [data-sheen] .w { color: transparent; display: inline; transform: none; }

/* Buttons glow up on hover/focus and flash brighter while pressed */
.glow, .glow-soft { transition: box-shadow 0.45s var(--ease-out), transform 0.2s var(--ease-out), border-color 0.3s, background-color 0.3s; }
.glow:hover, .glow:focus-visible {
  box-shadow: 0 0 0 1px rgb(239 111 78 / 0.6), 0 0 24px 2px rgb(239 111 78 / 0.5), 0 0 70px 14px rgb(239 111 78 / 0.22);
}
.glow:active {
  transform: scale(0.96);
  box-shadow: 0 0 0 2px rgb(246 203 115 / 0.7), 0 0 34px 6px rgb(239 111 78 / 0.7), 0 0 100px 24px rgb(239 111 78 / 0.3);
}
.glow-soft:hover, .glow-soft:focus-visible {
  border-color: rgb(251 246 236 / 0.7);
  box-shadow: 0 0 22px 2px rgb(169 166 214 / 0.35), 0 0 60px 10px rgb(57 48 160 / 0.5);
}
.glow-soft:active { transform: scale(0.96); }

/* Award cards link to their source: the border warms up and the arrow nudges out on hover */
a.award { transition: border-color 0.3s, background-color 0.3s; }
a.award:hover, a.award:focus-visible { border-color: rgb(184 67 42 / 0.5); background-color: #fff; }
.award__arrow { display: inline-block; transition: transform 0.3s var(--ease-out); }
a.award:hover .award__arrow { transform: translate(2px, -2px); }

/* Cards lift towards the cursor */
.lift { transition: transform 0.4s var(--ease-out), border-color 0.4s, background-color 0.4s; }
.lift:hover { transform: translateY(-6px); border-color: rgb(239 111 78 / 0.5); background-color: rgb(57 48 160 / 0.5); }

/* Hero zooms out and fades as it scrolls away (--hp 0..1, set from app.vue) */
@media (prefers-reduced-motion: no-preference) {
  .hero__inner {
    transform: scale(calc(1 - 0.12 * var(--hp, 0))) translateY(calc(var(--hp, 0) * 6rem));
    opacity: calc(1 - 0.6 * var(--hp, 0));
    transform-origin: 30% 50%;
  }
  .hero__glow { transform: scale(calc(1 + 0.4 * var(--hp, 0))); }
  .hero__brain { translate: 0 calc(var(--hp, 0) * -4rem); filter: opacity(calc(1 - 0.6 * var(--hp, 0))); }
}
</style>
