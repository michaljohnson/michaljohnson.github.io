// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  // The palette. Contrast (text on background): cream on night 15.5:1, coral on night 5.6:1,
  // sun on night 10.9:1, night on cream 15.5:1. Coral on cream is only 2.8:1, so links on
  // light sections use coral-ink (5.0:1) and bright coral stays for shapes and dark sections
  tailwindcss: {
    config: {
      theme: {
        extend: {
          colors: {
            night: '#141159', // dark sections
            violet: '#3930A0', // cards and glows on dark, headings on light
            coral: '#EF6F4E', // accent on dark
            'coral-ink': '#B8432A', // accent text on light
            sun: '#F6CB73', // highlight words on dark
            cream: '#FBF6EC', // light sections, text on dark
            lavender: '#A9A6D6', // muted text on dark (7.3:1)
            dusk: '#55547A' // muted text on light (6.6:1)
          },
          // headlines: Instrument Serif (one weight, regular + italic); body text stays Inter
          fontFamily: {
            display: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif']
          }
        }
      }
    }
  },
  // the German and French pages are built as their own static files (/de/index.html, /fr/index.html)
  nitro: {
    prerender: { routes: ['/de/', '/fr/'] }
  },
  runtimeConfig: {
    public: {
      siteUrl: 'https://michaljohnson.github.io', // switch to https://michaljohnson.ch once the domain points here
      name: '',
      email: '',
      github: '',
      linkedin: '',
      orcid: ''
    }
  }
})
