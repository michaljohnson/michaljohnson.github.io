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

const about = `
Software Entwicklerin mit Fokus auf Backend-Entwicklung und Machine Learning.
Aktuell im Bachelor of Engineering Informatik an der ZHAW.
Erfahrung in der Entwicklung von Web-Applikationen, ML-Systemen und Android Apps.
`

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
    tech: ['Python', 'scikit-learn', 'XGBoost', 'FastAPI', 'PostgreSQL', 'Docker', 'MLflow']
  },
  {
    name: 'Modulwahl Tool',
    client: 'ZHAW IT Department',
    description: 'Webapplikation zur Verwaltung von Modul-Wahlen mit automatischer ECTS- und Kapazitätsprüfung. Produktiv im Einsatz für ~300 Studierende pro Wahlgang.',
    tech: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'WebSocket']
  },
  {
    name: 'ESY-Monitor',
    client: 'campingfisch GmbH',
    description: 'Modernisierung einer nativen Android Monitoring-App mit Datenvisualisierung. Aktualisierung, Code-Refactoring und Deployment im Google Play Store.',
    tech: ['Android SDK', 'Java', 'Gradle', 'AndroidX', 'AndroidPlot']
  },
  {
    name: 'PoC Workflow-Engines',
    client: 'Hostpoint AG',
    description: 'Evaluation und Vergleich von Workflow-Engines zur Automatisierung von Business-Prozessen. BPMN-Modellierung und Empfehlung basierend auf definierten Kriterien.',
    tech: ['Java', 'Spring Boot', 'Docker', 'Camunda', 'Flowable', 'Kogito', 'jBPM']
  },
  {
    name: 'Lernello',
    client: 'ZHAW & Wild Armaturen AG',
    description: 'KI-gestützte Lernplattform zur Optimierung betrieblicher Weiterbildung mit automatisierter Erstellung interaktiver Lerneinheiten und Prüfungen.',
    tech: ['Java', 'Spring Boot', 'Svelte', 'SvelteKit', 'TailwindCSS', 'Docker']
  }
]
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 font-sans">
    <!-- Navigation -->
    <nav class="fixed top-0 w-full bg-white/80 backdrop-blur-sm border-b border-gray-200 z-50">
      <div class="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
        <span class="font-semibold">{{ profile.name }}</span>
        <div class="flex gap-6 text-sm">
          <a href="#about" class="hover:text-blue-600 transition">Über mich</a>
          <a href="#skills" class="hover:text-blue-600 transition">Skills</a>
          <a href="#experience" class="hover:text-blue-600 transition">Erfahrung</a>
          <a href="#projects" class="hover:text-blue-600 transition">Projekte</a>
          <a href="#contact" class="hover:text-blue-600 transition">Kontakt</a>
        </div>
      </div>
    </nav>

    <main class="max-w-4xl mx-auto px-6">
      <!-- Hero -->
      <section class="min-h-screen flex flex-col justify-center pt-16">
        <h1 class="text-5xl font-bold mb-4">{{ profile.name }}</h1>
        <p class="text-2xl text-gray-600 mb-6">{{ profile.title }}</p>
        <p class="text-lg text-gray-500 mb-8">{{ profile.location }}</p>
        <div class="flex gap-4">
          <a href="#contact" class="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Kontakt
          </a>
          <a href="#projects" class="px-6 py-3 border border-gray-300 rounded-lg hover:border-gray-400 transition">
            Projekte ansehen
          </a>
        </div>
      </section>

      <!-- About -->
      <section id="about" class="py-20">
        <h2 class="text-3xl font-bold mb-8">Über mich</h2>
        <p class="text-lg text-gray-600 leading-relaxed whitespace-pre-line mb-8">{{ about }}</p>

        <h3 class="text-xl font-semibold mb-4">Sprachen</h3>
        <div class="flex flex-wrap gap-4">
          <div v-for="lang in languages" :key="lang.name" class="bg-white px-4 py-2 rounded-lg shadow-sm">
            <span class="font-medium">{{ lang.name }}</span>
            <span class="text-gray-500 ml-2">{{ lang.level }}</span>
          </div>
        </div>
      </section>

      <!-- Skills -->
      <section id="skills" class="py-20">
        <h2 class="text-3xl font-bold mb-8">Skills</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div v-for="skill in skills" :key="skill.category" class="bg-white p-6 rounded-lg shadow-sm">
            <h3 class="font-semibold mb-4 text-blue-600">{{ skill.category }}</h3>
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
        <h3 class="text-2xl font-bold mt-12 mb-6">Zertifikate</h3>
        <div class="space-y-4">
          <div v-for="cert in certifications" :key="cert.name" class="bg-white p-4 rounded-lg shadow-sm flex justify-between items-center">
            <div>
              <p class="font-medium">{{ cert.name }}</p>
              <p class="text-sm text-gray-500">{{ cert.issuer }}</p>
            </div>
            <span class="text-sm text-gray-500">{{ cert.year }}</span>
          </div>
        </div>
      </section>

      <!-- Experience -->
      <section id="experience" class="py-20">
        <h2 class="text-3xl font-bold mb-8">Berufserfahrung</h2>
        <div class="space-y-6">
          <div v-for="job in experience" :key="job.company + job.role" class="bg-white p-6 rounded-lg shadow-sm">
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-semibold text-lg">{{ job.role }}</h3>
              <span class="text-sm text-gray-500">{{ job.period }}</span>
            </div>
            <p class="text-blue-600 mb-2">{{ job.company }}</p>
            <p class="text-gray-600">{{ job.description }}</p>
          </div>
        </div>

        <h3 class="text-2xl font-bold mt-12 mb-6">Ausbildung</h3>
        <div class="space-y-4">
          <div v-for="edu in education" :key="edu.school + edu.degree" class="bg-white p-6 rounded-lg shadow-sm">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="font-semibold">{{ edu.degree }}</h4>
                <p class="text-blue-600">{{ edu.school }}</p>
                <p class="text-sm text-gray-500 mt-1">{{ edu.note }}</p>
              </div>
              <span class="text-sm text-gray-500">{{ edu.period }}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Projects -->
      <section id="projects" class="py-20">
        <h2 class="text-3xl font-bold mb-8">Projekte</h2>
        <div class="space-y-6">
          <div v-for="project in projects" :key="project.name" class="bg-white p-6 rounded-lg shadow-sm">
            <div class="flex justify-between items-start mb-2">
              <h3 class="font-semibold text-lg">{{ project.name }}</h3>
              <span class="text-sm text-blue-600">{{ project.client }}</span>
            </div>
            <p class="text-gray-600 mb-4">{{ project.description }}</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in project.tech"
                :key="tech"
                class="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" class="py-20">
        <h2 class="text-3xl font-bold mb-8">Kontakt</h2>
        <div class="bg-white p-8 rounded-lg shadow-sm">
          <p class="text-lg text-gray-600 mb-6">
            Interessiert an einer Zusammenarbeit? Schreib mir!
          </p>
          <div class="space-y-4">
            <a :href="'mailto:' + profile.email" class="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition">
              <span>{{ profile.email }}</span>
            </a>
            <a :href="'https://' + profile.github" target="_blank" class="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition">
              <span>{{ profile.github }}</span>
            </a>
            <a :href="'https://' + profile.linkedin" target="_blank" class="flex items-center gap-3 text-gray-600 hover:text-blue-600 transition">
              <span>{{ profile.linkedin }}</span>
            </a>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="border-t border-gray-200 py-8 mt-20">
      <div class="max-w-4xl mx-auto px-6 text-center text-gray-500 text-sm">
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
