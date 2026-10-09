<script setup lang="ts">
const config = useRuntimeConfig()

const profile = {
  name: config.public.name,
  title: config.public.title,
  email: config.public.email,
  location: config.public.location,
  github: config.public.github,
  linkedin: config.public.linkedin
}

const about = `Software Engineering student with a strong interest in software architecture and IT project management.

Experience in full-stack development, machine learning PoCs, and modern backend/frontend technologies. I care about clean architecture, maintainable code, and well-structured systems that scale in real-world environments.

I love teaming up with other devs to build cool stuff and fix problems. `

const languages = [
  { name: 'Deutsch', level: 'Muttersprache' },
  { name: 'Englisch', level: 'C2' },
  { name: 'Französisch', level: 'B2' }
]

const skills = [
  { category: 'Programmierung', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'C', 'C#'] },
  { category: 'Frameworks', items: ['Spring Boot', 'React', 'Svelte', 'SvelteKit', 'FastAPI'] },
  { category: 'DevOps & Tools', items: ['Docker', 'Git', 'GitHub Actions', 'Gradle', 'Bruno'] },
  { category: 'Datenbanken & ML', items: ['PostgreSQL', 'H2', 'scikit-learn', 'XGBoost', 'MLflow'] },
  { category: 'Workflow & API', items: ['Camunda 8', 'Flowable', 'Swagger', 'REST', 'WebSocket'] }
]

const experience = [
  {
    role: 'Teaching Assistant - Software Entwicklung',
    company: 'ZHAW',
    period: '02/2026 - 06/2026',
    description: 'Unterstützung in der Lehre für Software Entwicklung'
  },
  {
    role: 'Software Developer - Praktikum',
    company: 'Hostpoint AG',
    period: '07/2025 - 09/2025',
    description: 'Entwicklung von Backend-Services und Workflow-Automatisierung'
  },
  {
    role: 'Fachlehrperson Naturwissenschaften',
    company: 'Gymnasium NSZ',
    period: '03/2019 - 09/2020',
    description: 'Unterricht in naturwissenschaftlichen Fächern'
  }
]

const education = [
  {
    degree: 'Bachelor of Engineering in Informatik',
    school: 'ZHAW',
    period: '2023 - heute',
    note: 'Notendurchschnitt: 5.39'
  },
  {
    degree: 'Bachelor of Science in Informatik',
    school: 'UZH',
    period: '2021 - 2023',
    note: 'Notendurchschnitt: 5.1'
  }
]

const certifications = [
  { name: 'Certified Professional for Software Architecture', issuer: 'iSQI GmbH', year: '2025' },
  { name: 'Certified Professional for Requirements Engineering', issuer: 'iSQI GmbH', year: '2025' },
  { name: 'Certificate Proficiency English C2', issuer: 'International Language Centers', year: '2017' }
]

const projects = [
  {
    name: 'Abuse Detection Service',
    client: 'Hostpoint AG',
    description: 'Service zur automatischen Erkennung betrügerischer Domainbestellungen. Evaluierung verschiedener ML-Modelle zur Erstellung eines Scoring-Systems.',
    tech: ['Python', 'scikit-learn', 'XGBoost', 'FastAPI', 'PostgreSQL', 'Docker', 'MLflow'],
    image: '/project-abuse-detection.png'
  },
  {
    name: 'Modulwahl Tool',
    client: 'ZHAW IT Department',
    description: 'Webapplikation zur Verwaltung von Modul-Wahlen mit automatischer ECTS- und Kapazitätsprüfung. Produktiv im Einsatz für ~300 Studierende pro Wahlgang.',
    tech: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'WebSocket'],
    image: '/project-modulwahl.png'
  },
  {
    name: 'ESY-Monitor',
    client: 'campingfisch GmbH',
    description: 'Modernisierung einer nativen Android Monitoring-App mit Datenvisualisierung. Aktualisierung, Code-Refactoring und Deployment im Google Play Store.',
    tech: ['Android SDK', 'Java', 'Gradle', 'AndroidX', 'AndroidPlot'],
    image: null
  },
  {
    name: 'PoC Workflow-Engines',
    client: 'Hostpoint AG',
    description: 'Evaluation und Vergleich von Workflow-Engines zur Automatisierung von Business-Prozessen. BPMN-Modellierung und Empfehlung basierend auf definierten Kriterien.',
    tech: ['Java', 'Spring Boot', 'Docker', 'Camunda', 'Flowable', 'Kogito', 'jBPM'],
    image: null
  },
  {
    name: 'Lernello',
    client: 'ZHAW & Wild Armaturen AG',
    description: 'KI-gestützte Lernplattform zur Optimierung betrieblicher Weiterbildung mit automatisierter Erstellung interaktiver Lerneinheiten und Prüfungen.',
    tech: ['Java', 'Spring Boot', 'Svelte', 'SvelteKit', 'TailwindCSS', 'Docker'],
    image: null
  }
]
</script>

<template>
  <div class="min-h-screen bg-white text-gray-900 font-sans">
    <!-- Navigation -->
    <nav class="fixed top-0 w-full bg-white/80 backdrop-blur-sm border-b border-gray-200 z-50">
      <div class="max-w-6xl mx-auto px-6 py-4 flex justify-center items-center">
        <div class="flex gap-8 text-sm font-medium tracking-wider">
          <a href="#about" class="text-gray-700 hover:text-rose-500 transition uppercase">Über mich</a>
          <a href="#skills" class="text-gray-700 hover:text-rose-500 transition uppercase">Skills</a>
          <a href="#projects" class="text-gray-700 hover:text-rose-500 transition uppercase">Projekte</a>
          <a href="#experience" class="text-gray-700 hover:text-rose-500 transition uppercase">Erfahrung</a>
          <a href="#contact" class="text-gray-700 hover:text-rose-500 transition uppercase">Kontakt</a>
        </div>
      </div>
    </nav>

    <!-- Hero -->
    <section class="min-h-screen relative flex flex-col justify-center items-center text-center px-6 pt-16">
      <!-- Background Image -->
      <div class="absolute inset-0 z-0">
        <img src="/hero.jpg" alt="" class="w-full h-full object-cover" />
        <div class="absolute inset-0 bg-black/40"></div>
      </div>

      <!-- Content -->
      <h1 class="relative z-10 text-5xl md:text-6xl font-bold text-white mb-4">{{ profile.name }}</h1>
      <p class="relative z-10 text-2xl text-white/90 mb-8">{{ profile.title }}</p>
      <p class="relative z-10 text-lg text-white/80 mb-10">{{ profile.location }}</p>

      <!-- Social Icons -->
      <div class="relative z-10 flex gap-4">
        <a :href="'mailto:' + profile.email" class="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 transition">
          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
          </svg>
        </a>
        <a :href="'https://' + profile.github" target="_blank" class="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 transition">
          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
          </svg>
        </a>
        <a :href="'https://' + profile.linkedin" target="_blank" class="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-700 transition">
          <svg class="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
        </a>
      </div>
    </section>

    <main class="max-w-6xl mx-auto">
      <!-- About Section -->
      <section id="about" class="py-24 px-6">
        <div class="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p class="text-gray-500 uppercase tracking-wider text-sm mb-2">Über mich</p>
            <h2 class="text-4xl font-bold text-rose-500 mb-6">Software Entwicklerin</h2>
            <p class="text-gray-600 leading-relaxed mb-8">{{ about }}</p>

            <div class="flex flex-wrap gap-3">
              <div v-for="lang in languages" :key="lang.name" class="px-4 py-2 bg-gray-100 rounded">
                <span class="font-medium">{{ lang.name }}</span>
                <span class="text-gray-500 ml-2">{{ lang.level }}</span>
              </div>
            </div>
          </div>
          <div class="h-80 rounded-lg overflow-hidden">
            <img src="/profile.png" alt="Michal Johnson" class="w-full h-full object-cover object-top" />
          </div>
        </div>
      </section>

      <!-- Skills Section -->
      <section id="skills" class="py-24 px-6 bg-gray-50">
        <div class="text-center mb-16">
          <p class="text-gray-500 uppercase tracking-wider text-sm mb-2">Technologien</p>
          <h2 class="text-4xl font-bold text-rose-500">Skills & Zertifikate</h2>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          <div v-for="skill in skills" :key="skill.category" class="bg-white p-6 rounded-lg">
            <h3 class="font-semibold mb-4 text-rose-500">{{ skill.category }}</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="item in skill.items"
                :key="item"
                class="px-3 py-1 bg-gray-100 rounded-full text-sm"
              >
                {{ item }}
              </span>
            </div>
          </div>
        </div>

        <!-- Certifications -->
        <div class="grid md:grid-cols-3 gap-6">
          <div v-for="cert in certifications" :key="cert.name" class="bg-white p-6 rounded-lg">
            <p class="font-medium text-gray-900">{{ cert.name }}</p>
            <p class="text-sm text-gray-500 mt-1">{{ cert.issuer }} - {{ cert.year }}</p>
          </div>
        </div>
      </section>

      <!-- Projects Section -->
      <section id="projects" class="py-24 px-6">
        <div class="text-center mb-16">
          <p class="text-gray-500 uppercase tracking-wider text-sm mb-2">Portfolio</p>
          <h2 class="text-4xl font-bold text-rose-500">Projekte</h2>
        </div>

        <div class="space-y-12">
          <div v-for="(project, index) in projects" :key="project.name">
            <div class="grid md:grid-cols-2 gap-12 items-center" :class="index % 2 === 1 ? 'md:flex-row-reverse' : ''">
              <div :class="index % 2 === 1 ? 'md:order-2' : ''">
                <div v-if="project.image" class="h-64 rounded-lg overflow-hidden">
                  <img :src="project.image" :alt="project.name" class="w-full h-full object-cover" />
                </div>
                <div v-else class="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
                  <span class="text-gray-400">Projekt-Bild</span>
                </div>
              </div>
              <div :class="index % 2 === 1 ? 'md:order-1' : ''">
                <p class="text-gray-500 uppercase tracking-wider text-sm mb-2">{{ project.client }}</p>
                <h3 class="text-2xl font-bold text-rose-500 mb-4">{{ project.name }}</h3>
                <p class="text-gray-600 mb-6">{{ project.description }}</p>
                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="tech in project.tech"
                    :key="tech"
                    class="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-sm"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Experience Section -->
      <section id="experience" class="py-24 px-6 bg-gray-50">
        <div class="grid md:grid-cols-2 gap-16 items-start">
          <div class="bg-gray-100 h-96 rounded-lg flex items-center justify-center">
            <span class="text-gray-400">Bild-Platzhalter</span>
          </div>
          <div>
            <p class="text-gray-500 uppercase tracking-wider text-sm mb-2">Karriere</p>
            <h2 class="text-4xl font-bold text-rose-500 mb-8">Berufserfahrung</h2>

            <div class="space-y-6">
              <div v-for="job in experience" :key="job.company + job.role" class="border-l-2 border-rose-500 pl-6">
                <div class="flex justify-between items-start mb-1">
                  <h3 class="font-semibold">{{ job.role }}</h3>
                </div>
                <p class="text-rose-500 text-sm mb-1">{{ job.company }} | {{ job.period }}</p>
                <p class="text-gray-600 text-sm">{{ job.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Education -->
        <div class="grid md:grid-cols-2 gap-16 items-start mt-24">
          <div>
            <p class="text-gray-500 uppercase tracking-wider text-sm mb-2">Bildung</p>
            <h2 class="text-4xl font-bold text-rose-500 mb-8">Ausbildung</h2>

            <div class="space-y-6">
              <div v-for="edu in education" :key="edu.school + edu.degree" class="border-l-2 border-rose-500 pl-6">
                <h3 class="font-semibold">{{ edu.degree }}</h3>
                <p class="text-rose-500 text-sm mb-1">{{ edu.school }} | {{ edu.period }}</p>
                <p class="text-gray-600 text-sm">{{ edu.note }}</p>
              </div>
            </div>
          </div>
          <div class="bg-gray-100 h-80 rounded-lg flex items-center justify-center">
            <span class="text-gray-400">Bild-Platzhalter</span>
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section id="contact" class="py-24 px-6">
        <div class="text-center mb-12">
          <p class="text-gray-500 uppercase tracking-wider text-sm mb-2">Kontakt</p>
          <h2 class="text-4xl font-bold text-rose-500 mb-4">Let's Connect</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Interessiert an einer Zusammenarbeit? Ich freue mich auf deine Nachricht.
          </p>
        </div>

        <div class="flex justify-center gap-4">
          <a :href="'mailto:' + profile.email" class="px-8 py-3 bg-rose-500 text-white rounded hover:bg-rose-600 transition font-medium">
            E-Mail senden
          </a>
          <a :href="'https://' + profile.linkedin" target="_blank" class="px-8 py-3 border-2 border-rose-500 text-rose-500 rounded hover:bg-rose-50 transition font-medium">
            LinkedIn
          </a>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="bg-rose-500 py-8">
      <div class="max-w-6xl mx-auto px-6 text-center text-white text-sm">
        {{ new Date().getFullYear() }} {{ profile.name }}
      </div>
    </footer>
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
  font-family: 'Inter', sans-serif;
}
</style>
