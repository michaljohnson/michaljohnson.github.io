import { locales, localize, type Locale, ui, role, affiliation, description, about, robots, robotsSoon, awards, projects, publications, now, certifications, beyond, skills } from '~/data/content'

const all = { ui, role, affiliation, description, about, robots, robotsSoon, awards, projects, publications, now, certifications, beyond, skills }

// The language comes from the first part of the path: /de/ and /fr/, anything else is English
export function useLocale(): Locale {
  const first = useRoute().path.split('/')[1]
  return locales.find(l => l.code === first)?.code ?? 'en'
}

// The page content in the language of the current page
export function useContent() {
  return localize(all, useLocale())
}
