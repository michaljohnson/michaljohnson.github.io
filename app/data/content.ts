// All page content in one place; the components only lay it out.
// Personal contact data (name, email, links) stays in .env, see .env.example
//
// Three languages: English at /, German at /de/, French at /fr/. A text that differs per
// language is written as { en, de, fr } right where it is used, so the three versions sit
// side by side; names, tools and dates stay plain strings. useContent() picks the language.

export const locales = [
  { code: 'en', label: 'EN', name: 'English', path: '/', og: 'en_US' },
  { code: 'de', label: 'DE', name: 'Deutsch', path: '/de/', og: 'de_CH' },
  { code: 'fr', label: 'FR', name: 'Français', path: '/fr/', og: 'fr_CH' }
] as const
export type Locale = typeof locales[number]['code']

export type T = Record<Locale, string>
type Text = string | T

// The same data with every { en, de, fr } replaced by the text for one language
export type Localized<X> = X extends T ? string
  : X extends readonly (infer U)[] ? Localized<U>[]
    : X extends object ? { [K in keyof X]: Localized<X[K]> }
      : X
export function localize<X>(value: X, lang: Locale): Localized<X> {
  if (Array.isArray(value)) return value.map(v => localize(v, lang)) as Localized<X>
  if (value && typeof value === 'object') {
    if ('en' in value && 'de' in value && 'fr' in value) return (value as T)[lang] as Localized<X>
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)])) as Localized<X>
  }
  return value as Localized<X>
}

// Words of the page itself: navigation, headings, buttons
export const ui = {
  location: { en: 'Swiss', de: 'Schweizerin', fr: 'Suissesse' },
  skip: { en: 'Skip to content', de: 'Zum Inhalt springen', fr: 'Aller au contenu' },
  toTop: { en: 'to the top', de: 'zum Seitenanfang', fr: 'retour en haut' },
  menu: { en: 'Menu', de: 'Menü', fr: 'Menu' },
  language: { en: 'Language', de: 'Sprache', fr: 'Langue' },
  nav: {
    work: { en: 'Work', de: 'Projekte', fr: 'Projets' },
    about: { en: 'About', de: 'Über mich', fr: 'À propos' },
    now: { en: 'Now', de: 'Aktuell', fr: 'En ce moment' },
    publications: { en: 'Publications', de: 'Publikationen', fr: 'Publications' },
    contact: { en: 'Contact', de: 'Kontakt', fr: 'Contact' }
  },
  // the hero sentence in four parts: plain, highlighted, plain, coral
  hero: [
    { en: 'I build', de: 'Ich entwickle', fr: 'Je développe' },
    { en: 'agentic AI for robots', de: 'agentische KI für Roboter,', fr: 'une IA agentique pour des robots' },
    { en: 'that plan, act and', de: 'die planen, handeln und', fr: 'qui planifient, agissent et' },
    { en: 'keep going when a step fails.', de: 'weitermachen, wenn ein Schritt misslingt.', fr: 'continuent quand une étape échoue.' }
  ],
  brain: {
    think: { en: 'plan · reason · recover', de: 'planen · abwägen · korrigieren', fr: 'planifier · raisonner · corriger' },
    act: { en: 'navigate · grasp · place', de: 'navigieren · greifen · ablegen', fr: 'naviguer · saisir · poser' }
  },
  getInTouch: { en: 'Get in touch', de: 'Kontakt aufnehmen', fr: 'Me contacter' },
  seeWork: { en: 'See my work', de: 'Meine Projekte ansehen', fr: 'Voir mes projets' },
  scrollToWork: { en: 'Scroll to work', de: 'Zu den Projekten', fr: 'Aller aux projets' },
  beyond: { en: 'Beyond the lab', de: 'Ausserhalb des Labors', fr: 'Au-delà du labo' },
  work: {
    eyebrow: { en: 'Selected work', de: 'Ausgewählte Projekte', fr: 'Projets sélectionnés' },
    heading: { en: 'From research robots to software', de: 'Von Forschungsrobotern bis zu Software,', fr: 'Des robots de recherche aux logiciels' },
    highlight: { en: 'people use every day.', de: 'die Menschen jeden Tag nutzen.', fr: 'qu’on utilise tous les jours.' }
  },
  aboutMe: { en: 'About me', de: 'Über mich', fr: 'À propos de moi' },
  robots: { en: 'Robots I work with', de: 'Roboter, mit denen ich arbeite', fr: 'Robots avec lesquels je travaille' },
  now: {
    eyebrow: { en: 'Now', de: 'Aktuell', fr: 'Actuellement' },
    heading: { en: "What I'm", de: 'Woran ich gerade', fr: 'Ce qui m’occupe' },
    highlight: { en: 'doing.', de: 'arbeite.', fr: 'en ce moment.' }
  },
  publications: { en: 'Publications', de: 'Publikationen', fr: 'Publications' },
  awards: { en: 'Awards', de: 'Auszeichnungen', fr: 'Distinctions' },
  certifications: { en: 'Certifications', de: 'Zertifikate', fr: 'Certifications' },
  certificate: { en: 'Certificate', de: 'Zertifikat', fr: 'Certificat' },
  contact: {
    eyebrow: { en: 'Contact', de: 'Kontakt', fr: 'Contact' },
    heading: { en: "Let's build robots that", de: 'Bauen wir Roboter, die', fr: 'Construisons des robots qui' },
    highlight: { en: 'finish the job.', de: 'ihre Aufgabe wirklich erledigen.', fr: 'vont au bout de leur tâche.' },
    email: { en: 'Send me an email', de: 'E-Mail schreiben', fr: 'Envoyer un e-mail' }
  },
  project: { en: 'Project', de: 'Projekt', fr: 'Projet' },
  chooseClip: { en: 'Choose the clip', de: 'Video auswählen', fr: 'Choisir la vidéo' },
  watchFull: { en: '▶ Watch the 3-min video', de: '▶ Video ansehen (3 Min.)', fr: '▶ Voir la vidéo (3 min)' },
  fullVideo: { en: 'full video', de: 'ganzes Video', fr: 'vidéo complète' },
  closeVideo: { en: 'Close video', de: 'Video schliessen', fr: 'Fermer la vidéo' },
  // quotation marks as each language writes them
  quote: { en: '“{}”', de: '«{}»', fr: '« {} »' }
}

export const role: Text = { en: 'Agentic AI for Robotics', de: 'Agentische KI für Robotik', fr: 'IA agentique pour la robotique' }
export const affiliation = 'ZHAW InIT · Distributed Systems Group'
export const description: Text = {
  en: "Master's student at ZHAW InIT in the Distributed Systems group, working on agentic AI for robots on long-horizon tasks.",
  de: 'Masterstudentin an der ZHAW (InIT, Distributed Systems Group). Ich entwickle agentische KI, mit der Roboter lange, mehrstufige Aufgaben selbstständig erledigen.',
  fr: 'Étudiante en master à la ZHAW (InIT, Distributed Systems Group). Je développe une IA agentique qui permet aux robots d’accomplir seuls de longues tâches en plusieurs étapes.'
}

export const about: Text = {
  en: `I work on agentic AI for robots on long-horizon tasks: systems that break a goal into many steps, carry them out, and keep going when a step fails. I come from software engineering. My bachelor's thesis is where I found my passion for robotics.`,
  de: 'Ich entwickle agentische KI für Roboter, die lange Aufgaben selbstständig erledigen: Systeme, die ein Ziel in viele Schritte zerlegen, diese ausführen und weitermachen, wenn etwas schiefgeht. Ursprünglich komme ich aus dem Software Engineering. In meiner Bachelorarbeit habe ich meine Leidenschaft für die Robotik entdeckt.',
  fr: 'Je développe une IA agentique pour des robots qui accomplissent de longues tâches : des systèmes qui décomposent un objectif en de nombreuses étapes, les exécutent et continuent quand l’une d’elles échoue. Je viens du génie logiciel. C’est pendant mon travail de bachelor que j’ai découvert ma passion pour la robotique.'
}

export const robots = ['Go2', 'SO-101', 'Piper', 'TurtleBot3', 'Summit']

export type Link = { label: Text, url: string }

// Shown under "Beyond the lab", below the text
// the whole card links to the source, so a visitor can check the award
export const awards: { title: Text, detail: Text, date: string, url?: string }[] = [
  {
    title: { en: 'Hirschmann Scholarship', de: 'Hirschmann-Stipendium', fr: 'Bourse Hirschmann' },
    detail: { en: 'Awarded for excellent academic performance', de: 'Für hervorragende Studienleistungen', fr: 'Pour d’excellents résultats académiques' },
    date: '2026',
    // the foundation for now; swap in the list of 2026 scholars once it is published
    url: 'https://www.hirschmann-stiftung.ch/'
  },
  {
    title: { en: 'Finalist – Smart Machines Award 2026', de: 'Finalistin – Smart Machines Award 2026', fr: 'Finaliste – Smart Machines Award 2026' },
    detail: { en: 'Bachelor thesis · Winterthur Chamber of Commerce (HAW)', de: 'Bachelorarbeit · Handelskammer Winterthur (HAW)', fr: 'Travail de bachelor · Chambre de commerce de Winterthour (HAW)' },
    date: '2026',
    // the announcement (in German)
    url: 'https://www.haw.ch/aktuell/preisverleihung-2026-smart-machines'
  }
]

type ProjectSource = {
  name: Text
  client: Text
  period?: Text
  description: Text
  tech: string[]
  image: string | null
  // a still image shown whole needs its size, so the page knows its height before it loads
  imageSize?: [number, number]
  video?: string
  // several clips in one frame, switched with small tabs (e.g. two planners on the same task)
  videos?: { src: string, poster: string, label: Text }[]
  // a long video with sound, opened from a button instead of looping in the frame
  fullVideo?: string
  // company logos instead of a picture: the scene then puts the company first (logo big,
  // company name as the headline, project name as the small line above it)
  logos?: { src: string, alt: string }[]
  // a sentence from a reference letter (only the quote - the letters themselves stay private).
  // The German page quotes the German letters word for word, so its note is empty there
  quote?: { text: Text, author: string, role: Text, note?: Text }
  links?: Link[]
}
export type Project = Localized<ProjectSource>

const fromGerman: T = { en: 'translated from the German reference letter', de: '', fr: 'traduit de l’allemand' }

// Every project gets a full-screen scroll scene, in this order
export const projects: ProjectSource[] = [
  {
    name: { en: 'Agentic Orchestration of Mobile Robots', de: 'Agentische Orchestrierung mobiler Roboter', fr: 'Orchestration agentique de robots mobiles' },
    client: { en: 'ZHAW InIT · Current research', de: 'ZHAW InIT · Aktuelle Forschung', fr: 'ZHAW InIT · Recherche actuelle' },
    period: { en: '09/2026 - present', de: '09/2026 – heute', fr: '09/2026 – aujourd’hui' },
    description: {
      en: "An LLM planner drives a real mobile manipulator (Summit XL with a UR5 arm) through multi-step tasks such as 'pick up the green cube and put it onto the brown box'. It calls skills to approach, pick and place, checks every step on the arm camera with SAM3, and recovers when a step fails. The same task runs with a frontier model (Claude Opus 5.5) and an open-weights model running locally (Qwen3.6-27B, 4-bit); underneath, each skill such as pick is a fixed sequence that works on its own in real time.",
      de: 'Ein LLM-Planer führt einen echten mobilen Manipulator (Summit XL mit UR5-Arm) durch mehrstufige Aufgaben, zum Beispiel «Nimm den grünen Würfel und stell ihn auf die braune Kiste». Dazu ruft er Skills auf – hinfahren, greifen, ablegen –, überprüft jeden Schritt mit SAM3 im Bild der Armkamera und korrigiert sich, wenn etwas nicht klappt. Dieselbe Aufgabe läuft einmal mit einem Frontier-Modell (Claude Opus 5.5) und einmal mit einem lokal laufenden Open-Weights-Modell (Qwen3.6-27B, 4-bit). Die einzelnen Skills wie das Greifen sind feste Abläufe, die eigenständig in Echtzeit laufen.',
      fr: 'Un planificateur LLM guide un vrai manipulateur mobile (Summit XL avec bras UR5) dans des tâches en plusieurs étapes, par exemple « Prends le cube vert et pose-le sur la boîte marron ». Il fait appel à des skills – se déplacer, saisir, déposer –, vérifie chaque étape avec SAM3 à partir de l’image de la caméra du bras et se corrige quand quelque chose échoue. La même tâche est exécutée une fois avec un modèle de pointe (Claude Opus 5.5) et une fois avec un modèle open-weights tournant en local (Qwen3.6-27B, 4 bits). Les skills, comme la saisie, sont des séquences fixes qui s’exécutent seules en temps réel.'
    },
    tech: ['Python', 'ROS 2', 'Nav2', 'MoveIt 2', 'SAM3', 'MCP', 'Summit XL', 'UR5', 'Qwen3.6-27B', 'Claude Opus 5.5', 'Claude Sonnet 4.6'],
    image: '/projects/research-qwen.jpg',
    videos: [
      { src: '/projects/research-qwen.mp4', poster: '/projects/research-qwen.jpg', label: 'Qwen3.6 open · 4×' },
      { src: '/projects/research-claude.mp4', poster: '/projects/research-claude.jpg', label: 'Opus 5.5 · 8×' },
      { src: '/projects/research-bin.mp4', poster: '/projects/research-bin.jpg', label: 'Sonnet 4.6 · 20×' }
    ],
    links: [{ label: { en: 'More projects on our group site', de: 'Weitere Projekte unserer Gruppe', fr: 'Autres projets de notre groupe' }, url: 'https://dsy-robotics.robopaas.dev/' }]
  },
  {
    // the title of the thesis and the paper, so it stays English everywhere
    name: 'Agentic AI for Long-Horizon Robotic Tasks',
    client: { en: "ZHAW · Bachelor's thesis", de: 'ZHAW · Bachelorarbeit', fr: 'ZHAW · Travail de bachelor' },
    description: {
      en: 'How can an LLM act as the "brain" of a robot on long, multi-step tasks? I built a modular control architecture on the Model Context Protocol (MCP) that drives a Summit XL mobile manipulator on ROS 2 in Gazebo, and compared three agentic designs (LLM + tools, multi-agent and skill-based) on the same robot and tools. A stronger architecture lets a smaller, cheaper model keep up with larger ones; where the reasoning sits changes the cost by up to about 40×; and reliability is bounded by how the system recovers from failure.',
      de: 'Wie kann ein LLM als «Gehirn» eines Roboters lange, mehrstufige Aufgaben steuern? Ich habe eine modulare Steuerungsarchitektur auf Basis des Model Context Protocol (MCP) entwickelt, die einen mobilen Manipulator (Summit XL) mit ROS 2 in Gazebo steuert. Damit habe ich drei agentische Ansätze verglichen – LLM mit Tools, Multi-Agent und skill-basiert –, alle mit demselben Roboter und denselben Tools. Die Ergebnisse: Mit einer besseren Architektur hält ein kleineres, günstigeres Modell mit grossen Modellen mit. Je nachdem, wo das Reasoning stattfindet, unterscheiden sich die Kosten um bis zu Faktor 40. Und wie zuverlässig das System ist, hängt davon ab, wie gut es sich von Fehlern erholt.',
      fr: 'Comment un LLM peut-il servir de « cerveau » à un robot pour des tâches longues en plusieurs étapes ? J’ai développé une architecture de contrôle modulaire basée sur le Model Context Protocol (MCP), qui pilote un manipulateur mobile (Summit XL) avec ROS 2 dans Gazebo. J’y ai comparé trois approches agentiques – LLM avec outils, multi-agents et fondée sur des skills –, toutes avec le même robot et les mêmes outils. Résultats : avec une meilleure architecture, un modèle plus petit et moins cher rivalise avec les grands modèles. Selon l’endroit où se fait le raisonnement, les coûts varient jusqu’à un facteur 40. Et la fiabilité du système dépend de sa capacité à se remettre d’une erreur.'
    },
    quote: {
      text: {
        en: 'I consider it outstanding both technically and in terms of the candidate’s commitment.',
        de: 'Ich halte die Arbeit für herausragend, sowohl fachlich als auch was das Engagement der Kandidatin betrifft.',
        fr: 'Je considère ce travail comme remarquable, tant sur le plan technique que par son engagement.'
      },
      author: 'Dr. Giovanni Toffetti',
      role: { en: 'Thesis supervisor, ZHAW School of Engineering', de: 'Betreuer der Bachelorarbeit, ZHAW School of Engineering', fr: 'Directeur du travail de bachelor, ZHAW School of Engineering' },
      note: { en: '', de: 'aus dem Englischen übersetzt', fr: 'traduit de l’anglais' }
    },
    tech: ['Python', 'ROS 2 Jazzy', 'Gazebo', 'MoveIt 2', 'Nav2', 'LiteLLM', 'MCP', 'SAM3'],
    image: '/projects/thesis-sim.jpg',
    // three full runs of the multi-agent design in the house simulation, sped up
    videos: [
      { src: '/projects/thesis-sim.mp4', poster: '/projects/thesis-sim.jpg', label: { en: 'Cube → bin', de: 'Würfel → Behälter', fr: 'Cube → bac' } },
      { src: '/projects/thesis-can.mp4', poster: '/projects/thesis-can.jpg', label: { en: 'Can → table · 16×', de: 'Dose → Tisch · 16×', fr: 'Canette → table · 16×' } },
      { src: '/projects/thesis-shoe.mp4', poster: '/projects/thesis-shoe.jpg', label: { en: 'Shoe → shoe · 12×', de: 'Schuh → Schuh · 12×', fr: 'Chaussure → chaussure · 12×' } }
    ],
    fullVideo: '/projects/thesis-full.mp4',
    links: [
      { label: { en: 'Full thesis (ZHAW)', de: 'Bachelorarbeit (ZHAW)', fr: 'Travail de bachelor (ZHAW)' }, url: 'https://digitalcollection.zhaw.ch/handle/11475/38340' },
      { label: { en: 'Paper on arXiv', de: 'Paper auf arXiv', fr: 'Article sur arXiv' }, url: 'https://arxiv.org/abs/2612.01746' },
      { label: { en: 'multi_agent on GitHub', de: 'multi_agent auf GitHub', fr: 'multi_agent sur GitHub' }, url: 'https://github.com/michaljohnson/multi_agent' },
      { label: { en: 'skill_based on GitHub', de: 'skill_based auf GitHub', fr: 'skill_based sur GitHub' }, url: 'https://github.com/michaljohnson/skill_based' }
    ]
  },
  {
    name: 'Vorwahltool 2.0',
    client: { en: 'ZHAW IT Department', de: 'IT-Abteilung der ZHAW', fr: 'Service informatique de la ZHAW' },
    period: { en: 'Project thesis · 2025', de: 'Projektarbeit · 2025', fr: 'Travail de projet · 2025' },
    description: {
      en: 'Rebuilt from scratch, together with Hajir Ismaili, the tool nearly 300 students use to pre-select their modules from a portfolio of over 100, with the study regulations checked automatically. Delivered on time and in stable production since December 2025, with a maintainable, well-documented architecture so future developers can get started quickly.',
      de: 'Zusammen mit Hajir Ismaili habe ich das Tool von Grund auf neu entwickelt, mit dem fast 300 Studierende ihre Module aus über 100 Angeboten vorwählen. Die Studienordnung wird dabei automatisch geprüft. Termingerecht ausgeliefert und seit Dezember 2025 stabil im Einsatz – mit einer wartbaren, gut dokumentierten Architektur, in die sich neue Entwicklerinnen und Entwickler schnell einarbeiten können.',
      fr: 'Avec Hajir Ismaili, j’ai entièrement redéveloppé l’outil avec lequel près de 300 étudiants présélectionnent leurs modules parmi plus de 100. Le règlement d’études y est vérifié automatiquement. Livré dans les délais et en production stable depuis décembre 2025, avec une architecture maintenable et bien documentée que de nouveaux développeurs peuvent rapidement prendre en main.'
    },
    quote: {
      text: {
        en: 'I recommend Michal Johnson without reservation for demanding software development projects.',
        de: 'Ich empfehle Frau Michal Johnson […] ohne Vorbehalte für anspruchsvolle Software-Entwicklungsprojekte.',
        fr: 'Je recommande Michal Johnson sans réserve pour des projets de développement logiciel exigeants.'
      },
      author: 'Patrick Feisthammel',
      role: { en: 'Deputy Head of the Computer Science programme, ZHAW', de: 'Stv. Leiter des Studiengangs Informatik, ZHAW', fr: 'Responsable adjoint de la filière Informatique, ZHAW' },
      note: fromGerman
    },
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'React', 'TypeScript', 'Docker Compose', 'Nginx', 'Shibboleth / SAML', 'WebSocket / STOMP'],
    image: '/project-modulwahl.png',
    imageSize: [3024, 1738]
  },
  {
    name: 'ESY-Monitor',
    client: 'campingfisch GmbH',
    period: '2025',
    description: {
      en: 'Brought a ten-year-old Android monitoring app back to the current state of the art: compatible with new and older Android versions, a reworked interface, security updates, full technical documentation, a link to the company website, and published on the Google Play Store.',
      de: 'Eine zehn Jahre alte Android-Monitoring-App wieder auf den neuesten Stand gebracht: lauffähig auf neuen wie auf älteren Android-Versionen, mit überarbeiteter Oberfläche, aktuellen Sicherheitsupdates, vollständiger technischer Dokumentation und einem Link zur Firmenwebsite. Veröffentlicht im Google Play Store.',
      fr: 'Remise à jour d’une application Android de monitoring vieille de dix ans : compatible avec les versions récentes comme anciennes d’Android, interface retravaillée, mises à jour de sécurité, documentation technique complète et lien vers le site de l’entreprise. Publiée sur le Google Play Store.'
    },
    quote: {
      text: {
        en: 'The project was completed to our complete satisfaction. Our requirements for the ten-year-old software were quickly understood and implemented excellently.',
        de: 'Das Projekt wurde zu unserer vollsten Zufriedenheit abgeschlossen.',
        fr: 'Le projet a été réalisé à notre entière satisfaction. Nos exigences pour ce logiciel vieux de dix ans ont été rapidement comprises et parfaitement mises en œuvre.'
      },
      author: 'René Fischer',
      role: { en: 'Owner, Farelec Fischer', de: 'Inhaber, Farelec Fischer', fr: 'Propriétaire, Farelec Fischer' },
      note: fromGerman
    },
    tech: ['Android SDK', 'Java', 'Gradle', 'AndroidX', 'AndroidPlot'],
    image: null,
    logos: [{ src: '/logos/campingfisch.png', alt: 'campingfisch' }]
  },
  {
    name: 'PoC Workflow-Engines',
    client: 'Hostpoint AG',
    period: { en: 'Internship · Summer 2025', de: 'Praktikum · Sommer 2025', fr: 'Stage · été 2025' },
    description: {
      en: "Internship in Development & Business Operations at Switzerland's largest web hosting provider. Evaluated workflow engines for automating business processes, documented and presented the results, and built a proof of concept with one of them, modelling a reference process in BPMN.",
      de: 'Praktikum im Team Development & Business Operations beim grössten Webhoster der Schweiz. Ich habe Workflow-Engines für die Automatisierung von Geschäftsprozessen evaluiert, die Ergebnisse dokumentiert und präsentiert und mit einer davon einen Proof of Concept umgesetzt, inklusive eines in BPMN modellierten Referenzprozesses.',
      fr: 'Stage dans l’équipe Development & Business Operations du plus grand hébergeur web de Suisse. J’ai évalué des moteurs de workflow pour automatiser des processus métier, documenté et présenté les résultats, puis réalisé une preuve de concept avec l’un d’eux en modélisant un processus de référence en BPMN.'
    },
    quote: {
      text: {
        en: 'We came to know Michal Johnson as a strong communicator who is conscientious and dutiful, with good work organisation, great diligence and enthusiasm.',
        de: 'Wir haben Michal Johnson als kommunikationsstarke, gewissenhafte und pflichtbewusste Mitarbeiterin kennengelernt, die sich durch eine gute Arbeitsorganisation sowie grossen Fleiss und Einsatzfreude auszeichnete.',
        fr: 'Nous avons découvert en Michal Johnson une collaboratrice qui communique aisément, consciencieuse et fiable, qui s’est distinguée par une bonne organisation, une grande assiduité et beaucoup d’enthousiasme.'
      },
      author: 'Elias Wittwer',
      role: { en: 'Head of Development & Business Operations, Hostpoint AG', de: 'Leiter Development & Business Operations, Hostpoint AG', fr: 'Responsable Development & Business Operations, Hostpoint AG' },
      note: { ...fromGerman, en: 'translated from the German reference' }
    },
    tech: ['Java', 'Spring Boot', 'Docker', 'BPMN', 'DMN', 'Camunda', 'Flowable', 'Kogito', 'jBPM', 'Activiti'],
    image: null,
    logos: [{ src: '/logos/hostpoint.svg', alt: 'Hostpoint' }]
  },
  {
    name: 'Lernello',
    client: 'ZHAW & Wild Armaturen AG',
    period: { en: 'Spring 2025', de: 'Frühling 2025', fr: 'Printemps 2025' },
    description: {
      en: 'AI-supported learning platform for workplace training that automatically creates interactive learning units and exams, built in five months by a team of eight students. I was one of the two contacts to Wild Armaturen: requirements, regular check-ins, rolling the tool out to stakeholders, the final presentation to the management and a test run with the field staff.',
      de: 'KI-gestützte Lernplattform für die Weiterbildung im Betrieb: Sie erstellt automatisch interaktive Lerneinheiten und Prüfungen. Entwickelt in fünf Monaten von einem Team aus acht Studierenden. Ich war eine von zwei Ansprechpersonen für Wild Armaturen – zuständig für die Anforderungen, regelmässige Abstimmungen, die Einführung bei den Stakeholdern, die Schlusspräsentation vor der Geschäftsleitung und einen Testlauf mit dem Aussendienst.',
      fr: 'Plateforme d’apprentissage assistée par l’IA pour la formation en entreprise : elle crée automatiquement des unités d’apprentissage interactives et des examens. Développée en cinq mois par une équipe de huit étudiants. J’étais l’une des deux interlocutrices de Wild Armaturen, chargée de recueillir les exigences, d’organiser les échanges réguliers, de déployer l’outil auprès des parties prenantes, de présenter le résultat final à la direction et de mener un test avec le personnel de terrain.'
    },
    quote: {
      text: {
        en: 'Throughout the project, Ms Johnson impressed us with her strong social and presentation skills.',
        de: 'Frau Johnson hat uns während der gesamten Projektdauer durch ihre ausgeprägten Sozialkompetenzen und Präsentationsfähigkeiten überzeugt.',
        fr: 'Tout au long du projet, Madame Johnson nous a convaincus par ses solides compétences sociales et son aisance en présentation.'
      },
      author: 'Johanna Decurtins',
      role: 'Wild Armaturen AG',
      note: fromGerman
    },
    tech: ['Java', 'Spring Boot', 'TypeScript', 'SvelteKit', 'TailwindCSS', 'Docker'],
    image: null,
    logos: [{ src: '/logos/zhaw.svg', alt: 'ZHAW' }, { src: '/logos/wild.svg', alt: 'Wild Armaturen' }]
  }
]

// The paper title stays English in every language
export const publications: { title: string, authors: string[], venue: Text, date: string, summary: string, links: Link[] }[] = [
  {
    title: 'Agentic AI for Long-Horizon Robotic Tasks: A Qualitative Comparison of Design Approaches',
    authors: ['Michal Johnson', 'Charith Munasinghe', 'Lei Fu', 'Jorge Peña Queralta', 'Thomas Michael Bohnert', 'Giovanni Toffetti'],
    venue: { en: 'arXiv · submitted to ERF 2027', de: 'arXiv · eingereicht bei ERF 2027', fr: 'arXiv · soumis à ERF 2027' },
    date: '12/2026',
    summary: 'Analyses twenty-one agentic robot frameworks along five design dimensions: planning structure, feedback loop, grounding, memory and agent topology. Finds that no two frameworks share a benchmark and few check how reliable their own success judgement is, and proposes an evaluation protocol that compares architectures one design dimension at a time.',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2612.01746' },
      { label: 'PDF', url: 'https://arxiv.org/pdf/2612.01746' }
    ]
  },
  {
    title: 'An evaluation of agentic-AI approaches for long-horizon robotic tasks',
    authors: ['Michal Johnson'],
    venue: { en: "Bachelor's thesis · ZHAW", de: 'Bachelorarbeit · ZHAW', fr: 'Travail de bachelor · ZHAW' },
    date: '06/2026',
    summary: 'Builds a modular control architecture on the Model Context Protocol that lets an LLM drive a Summit XL mobile manipulator on ROS 2, and compares three agentic designs (LLM + tools, multi-agent and skill-based) on the same robot and tools. Shows that a stronger architecture lets a smaller model keep up with larger ones, that where the reasoning sits changes the cost by up to about 40×, and that reliability is bounded by how the system recovers from failure.',
    links: [
      { label: 'ZHAW digitalcollection', url: 'https://digitalcollection.zhaw.ch/handle/11475/38340' },
      { label: 'PDF', url: 'https://digitalcollection.zhaw.ch/bitstreams/6ac03b2d-4c63-4578-a4dd-050be00a5921/download' }
    ]
  }
]

const programme: T = { en: 'About the programme', de: 'Zum Studiengang', fr: 'Le programme' }

// Public site: only what is current. The full CV lives on LinkedIn (linked from this section)
// upcoming: the organisation is blurred out and a small label shown, while a role is not official yet
export const now: { title: Text, org: Text, period: Text, links?: Link[], upcoming?: Text }[] = [
  {
    title: 'General Manager',
    org: 'Winterthur Robotics Lab',
    period: { en: 'from 01/2027', de: 'ab 01/2027', fr: 'dès 01/2027' },
    links: [{ label: 'winterthur-robotics-lab.ch', url: 'https://winterthur-robotics-lab.ch/en' }]
  },
  {
    title: { en: 'Research Assistant', de: 'Wissenschaftliche Assistentin', fr: 'Assistante de recherche' },
    org: 'ZHAW InIT · Distributed Systems Group',
    period: { en: 'since 09/2026', de: 'seit 09/2026', fr: 'depuis 09/2026' },
    links: [
      { label: 'Distributed Systems for Robotics', url: 'https://dsy-robotics.robopaas.dev/' },
      { label: { en: 'Cloud Robotics on YouTube', de: 'Cloud Robotics auf YouTube', fr: 'Cloud Robotics sur YouTube' }, url: 'https://www.youtube.com/@cloudrobotics' }
    ]
  },
  {
    title: { en: 'MSc Computer Science', de: 'MSc Informatik', fr: 'MSc en informatique' },
    org: { en: 'ZHAW · Major in Robotics & Physical AI', de: 'ZHAW · Vertiefung Robotics & Physical AI', fr: 'ZHAW · Spécialisation Robotics & Physical AI' },
    period: '2026 - 2029',
    links: [{ label: programme, url: 'https://www.zhaw.ch/en/engineering/institutes-centres/init/mse-study' }]
  },
  {
    title: { en: 'BSc Computer Science, summa cum laude', de: 'BSc Informatik, summa cum laude', fr: 'BSc en informatique, summa cum laude' },
    org: { en: 'ZHAW · Major in Informatics', de: 'ZHAW · Vertiefung Informatik', fr: 'ZHAW · Spécialisation informatique' },
    period: '2026',
    links: [
      { label: programme, url: 'https://www.zhaw.ch/en/engineering/study/bachelors-degree-programmes/computer-science#c12683' },
      { label: { en: 'Diploma & grades', de: 'Diplom & Noten', fr: 'Diplôme & notes' }, url: '/certificates/bsc-diploma.pdf' }
    ]
  }
]

// Shown under "Now". Only certificates meant for sharing link their PDF.
// The certificate names are the official English titles, so they stay English
export const certifications: { name: Text, issuer: string, date: string, pdf?: string }[] = [
  { name: 'ISTQB Certified Tester, Foundation Level (CTFL v4.0)', issuer: 'Swiss Testing Board · iSQI', date: '04/2026', pdf: '/certificates/istqb-ctfl.pdf' },
  { name: 'Certified Professional for Software Architecture, Foundation Level', issuer: 'iSAQB · iSQI', date: '12/2025', pdf: '/certificates/cpsa-foundation-level.pdf' },
  { name: 'Certified Professional for Requirements Engineering, Foundation Level', issuer: 'IREB · iSQI', date: '10/2025', pdf: '/certificates/cpre-foundation-level.pdf' },
  { name: { en: 'English C2 (Proficiency)', de: 'Englisch C2 (Proficiency)', fr: 'Anglais C2 (Proficiency)' }, issuer: 'EF International School of English, Sydney', date: '2017', pdf: '/certificates/english-c2.pdf' }
]

// Draft in the first person - to be reviewed by Michal
export const beyond = {
  heading: { en: 'Mum. Engineer. Woman in robotics.', de: 'Mama. Ingenieurin. Frau in der Robotik.', fr: 'Maman. Ingénieure. Femme en robotique.' },
  text: {
    en: 'Robotics still has far too few women in it, and I want that to change. I want girls to see someone like them building robots, so they believe in themselves and dare to dream big.',
    de: 'In der Robotik gibt es noch immer viel zu wenige Frauen – das möchte ich ändern. Mädchen sollen sehen, dass jemand wie sie Roboter baut, damit sie an sich glauben und den Mut haben, gross zu träumen.',
    fr: 'La robotique compte encore bien trop peu de femmes, et je veux que cela change. Je veux que les filles voient quelqu’un qui leur ressemble construire des robots, pour qu’elles croient en elles et osent rêver grand.'
  }
}

export const skills: { label: Text, items: Text }[] = [
  { label: { en: 'Robotics', de: 'Robotik', fr: 'Robotique' }, items: 'ROS 2, Gazebo, MoveIt 2, Nav2' },
  { label: { en: 'Agentic AI', de: 'Agentische KI', fr: 'IA agentique' }, items: { en: 'LiteLLM, MCP, multi-agent orchestration', de: 'LiteLLM, MCP, Multi-Agent-Orchestrierung', fr: 'LiteLLM, MCP, orchestration multi-agents' } },
  { label: 'Backend', items: 'Java, Spring Boot, Python, PostgreSQL' },
  { label: 'Frontend', items: 'TypeScript, React, Svelte, Vue' },
  { label: { en: 'Infrastructure', de: 'Infrastruktur', fr: 'Infrastructure' }, items: 'Docker, GitHub Actions, Nginx' }
]
