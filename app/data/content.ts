// All page content in one place; the components only lay it out.
// Personal contact data (name, email, links) stays in .env, see .env.example

export const role = 'Agentic AI for Robotics'
export const affiliation = 'ZHAW InIT · Distributed Systems Group'
export const description = "Master's student at ZHAW InIT in the Distributed Systems group, working on agentic AI for robots on long-horizon tasks."

export const about = `I work on agentic AI for robots on long-horizon tasks: systems that break a goal into many steps, carry them out, and keep going when a step fails. I come from software engineering. My bachelor's thesis is where I found my passion for robotics.`

export const robots = ['Go2', 'SO-101', 'Piper', 'TurtleBot3', 'Summit']
// shown greyed out: I start working with these in January 2027
export const robotsSoon = ['G1', 'Galaxea']

export type Link = { label: string, url: string }

export const highlights: { title: string, detail: string, period: string }[] = [
  { title: 'Founding the ZHAW Robotics & AI Club', detail: 'A student club for building and testing robots together', period: 'Coming soon' },
  { title: 'Hirschmann Scholarship', detail: 'Awarded for excellent academic performance', period: '2026' },
  { title: '2nd place - Handelskammer award', detail: 'Bachelor thesis award', period: '2026' }
]

export type Project = {
  name: string
  client: string
  period?: string
  description: string
  tech: string[]
  image: string | null
  video?: string
  // several clips in one frame, switched with small tabs (e.g. two planners on the same task)
  videos?: { src: string, poster: string, label: string }[]
  // a long video with sound, opened from a button instead of looping in the frame
  fullVideo?: string
  // company logos instead of a picture: the scene then puts the company first (logo big,
  // company name as the headline, project name as the small line above it)
  logos?: { src: string, alt: string }[]
  // a sentence from a reference letter (only the quote - the letters themselves stay private)
  quote?: { text: string, author: string, role: string, note?: string }
  links?: Link[]
}

// Every project gets a full-screen scroll scene, in this order
export const projects: Project[] = [
  {
    name: 'Agentic Orchestration of Mobile Robots',
    client: 'ZHAW InIT · Current research',
    period: '09/2026 - present',
    description: "An LLM planner drives a real mobile manipulator (Summit XL with a UR5 arm) through multi-step tasks such as 'pick up the green cube and put it onto the brown box'. It calls skills to approach, pick and place, checks every step on the arm camera with SAM3, and recovers when a step fails. The same task runs with a frontier model (Claude Opus 5.5) and an open-weights model running locally (Qwen3.6-27B, 4-bit); underneath, each skill such as pick is a fixed sequence that works on its own in real time.",
    tech: ['Python', 'ROS 2', 'Nav2', 'MoveIt 2', 'SAM3', 'MCP', 'Summit XL', 'UR5', 'Qwen3.6-27B', 'Claude Opus 5.5', 'Claude Sonnet 4.6'],
    image: '/projects/research-qwen.jpg',
    videos: [
      { src: '/projects/research-qwen.mp4', poster: '/projects/research-qwen.jpg', label: 'Qwen3.6 open · 4×' },
      { src: '/projects/research-claude.mp4', poster: '/projects/research-claude.jpg', label: 'Opus 5.5 · 8×' },
      { src: '/projects/research-bin.mp4', poster: '/projects/research-bin.jpg', label: 'Sonnet 4.6 · 20×' }
    ],
    links: [{ label: 'More projects on our group site', url: 'https://dsy-robotics.robopaas.dev/' }]
  },
  {
    name: 'Agentic AI for Long-Horizon Robotic Tasks',
    client: "ZHAW · Bachelor's thesis",
    description: 'How can an LLM act as the "brain" of a robot on long, multi-step tasks? I built a modular control architecture on the Model Context Protocol (MCP) that drives a Summit XL mobile manipulator on ROS 2 in Gazebo, and compared three agentic designs (LLM + tools, multi-agent and skill-based) on the same robot and tools. A stronger architecture lets a smaller, cheaper model keep up with larger ones; where the reasoning sits changes the cost by up to about 40×; and reliability is bounded by how the system recovers from failure.',
    quote: {
      text: 'I consider it outstanding both technically and in terms of the candidate’s commitment.',
      author: 'Dr. Giovanni Toffetti',
      role: 'Thesis supervisor, ZHAW School of Engineering'
    },
    tech: ['Python', 'ROS 2 Jazzy', 'Gazebo', 'MoveIt 2', 'Nav2', 'LiteLLM', 'MCP', 'SAM3'],
    image: '/projects/thesis-sim.jpg',
    // three full runs of the multi-agent design in the house simulation, sped up
    videos: [
      { src: '/projects/thesis-sim.mp4', poster: '/projects/thesis-sim.jpg', label: 'Cube → bin' },
      { src: '/projects/thesis-can.mp4', poster: '/projects/thesis-can.jpg', label: 'Can → table · 16×' },
      { src: '/projects/thesis-shoe.mp4', poster: '/projects/thesis-shoe.jpg', label: 'Shoe → shoe · 12×' }
    ],
    fullVideo: '/projects/thesis-full.mp4',
    links: [
      { label: 'Paper on arXiv', url: 'https://arxiv.org/abs/2612.01746' },
      { label: 'multi_agent on GitHub', url: 'https://github.com/michaljohnson/multi_agent' },
      { label: 'skill_based on GitHub', url: 'https://github.com/michaljohnson/skill_based' }
    ]
  },
  {
    name: 'Vorwahltool 2.0',
    client: 'ZHAW IT Department',
    period: 'Project thesis · 2025',
    description: 'Rebuilt from scratch, together with Hajir Ismaili, the tool nearly 300 students use to pre-select their modules from a portfolio of over 100, with the study regulations checked automatically. Delivered on time and in stable production since December 2025, with a maintainable, well-documented architecture so future developers can get started quickly.',
    quote: {
      text: 'I recommend Michal Johnson without reservation for demanding software development projects.',
      author: 'Patrick Feisthammel',
      role: 'Deputy Head of the Computer Science programme, ZHAW',
      note: 'translated from the German reference letter'
    },
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Flyway', 'React', 'TypeScript', 'Docker Compose', 'Nginx', 'Shibboleth / SAML', 'WebSocket / STOMP'],
    image: '/project-modulwahl.png'
  },
  {
    name: 'ESY-Monitor',
    client: 'campingfisch GmbH',
    period: '2025',
    description: 'Brought a ten-year-old Android monitoring app back to the current state of the art: compatible with new and older Android versions, a reworked interface, security updates, full technical documentation, a link to the company website, and published on the Google Play Store.',
    quote: {
      text: 'The project was completed to our complete satisfaction. Our requirements for the ten-year-old software were quickly understood and implemented excellently.',
      author: 'René Fischer',
      role: 'Owner, Farelec Fischer',
      note: 'translated from the German reference letter'
    },
    tech: ['Android SDK', 'Java', 'Gradle', 'AndroidX', 'AndroidPlot'],
    image: null,
    logos: [{ src: '/logos/campingfisch.png', alt: 'campingfisch' }]
  },
  {
    name: 'PoC Workflow-Engines',
    client: 'Hostpoint AG',
    period: 'Internship · Summer 2025',
    description: "Internship in Development & Business Operations at Switzerland's largest web hosting provider. Evaluated workflow engines for automating business processes, documented and presented the results, and built a proof of concept with one of them, modelling a reference process in BPMN.",
    quote: {
      text: 'We came to know Michal Johnson as a strong communicator who is conscientious and dutiful, with good work organisation, great diligence and enthusiasm.',
      author: 'Elias Wittwer',
      role: 'Head of Development & Business Operations, Hostpoint AG',
      note: 'translated from the German reference'
    },
    tech: ['Java', 'Spring Boot', 'Docker', 'BPMN', 'DMN', 'Camunda', 'Flowable', 'Kogito', 'jBPM', 'Activiti'],
    image: null,
    logos: [{ src: '/logos/hostpoint.svg', alt: 'Hostpoint' }]
  },
  {
    name: 'Lernello',
    client: 'ZHAW & Wild Armaturen AG',
    period: 'Spring 2025',
    description: 'AI-supported learning platform for workplace training that automatically creates interactive learning units and exams, built in five months by a team of eight students. I was one of the two contacts to Wild Armaturen: requirements, regular check-ins, rolling the tool out to stakeholders, the final presentation to the management and a test run with the field staff.',
    quote: {
      text: 'Her communication skills, determination and reliability deserve particular mention.',
      author: 'Johanna Decurtins',
      role: 'Wild Armaturen AG',
      note: 'translated from the German reference letter'
    },
    tech: ['Java', 'Spring Boot', 'TypeScript', 'SvelteKit', 'TailwindCSS', 'Docker'],
    image: null,
    logos: [{ src: '/logos/zhaw.svg', alt: 'ZHAW' }, { src: '/logos/wild.svg', alt: 'Wild Armaturen' }]
  }
]

export const publications: { title: string, authors: string[], venue: string, date: string, summary: string, links: Link[] }[] = [
  {
    title: 'Agentic AI for Long-Horizon Robotic Tasks: A Qualitative Comparison of Design Approaches',
    authors: ['Michal Johnson', 'Charith Munasinghe', 'Lei Fu', 'Jorge Peña Queralta', 'Thomas Michael Bohnert', 'Giovanni Toffetti'],
    venue: 'arXiv · submitted to ERF 2027',
    date: '12/2026',
    summary: 'Analyses twenty-one agentic robot frameworks along five design dimensions: planning structure, feedback loop, grounding, memory and agent topology. Finds that no two frameworks share a benchmark and few check how reliable their own success judgement is, and proposes an evaluation protocol that compares architectures one design dimension at a time.',
    links: [
      { label: 'arXiv', url: 'https://arxiv.org/abs/2612.01746' },
      { label: 'PDF', url: 'https://arxiv.org/pdf/2612.01746' }
    ]
  }
]

// Public site: only what is current. The full CV lives on LinkedIn (linked from this section)
// upcoming: the organisation is blurred out and a small label shown, while a role is not official yet
export const now: { title: string, org: string, period: string, links?: Link[], upcoming?: string }[] = [
  // not official yet: the lab is left out of the site entirely and shown as a blurred placeholder.
  // Once official, delete `upcoming` and restore: org: 'Winterthur Robotics Lab',
  // links: [{ label: 'winterthur-robotics-lab.ch', url: 'https://winterthur-robotics-lab.ch/en' }]
  { title: 'Lab Manager', org: '', period: 'since 12/2026', upcoming: 'Upcoming' },
  { title: 'Research Assistant', org: 'ZHAW InIT · Distributed Systems Group', period: 'since 09/2026', links: [{ label: 'Distributed Systems for Robotics', url: 'https://dsy-robotics.robopaas.dev/' }, { label: 'Cloud Robotics on YouTube', url: 'https://www.youtube.com/@cloudrobotics' }] },
  { title: 'MSc Computer Science', org: 'ZHAW · Major in Robotics & Physical AI', period: '2026 - 2029', links: [{ label: 'About the programme', url: 'https://www.zhaw.ch/en/engineering/institutes-centres/init/mse-study' }] },
  { title: 'BSc Computer Science, summa cum laude', org: 'ZHAW · Major in Informatics', period: '2026', links: [{ label: 'About the programme', url: 'https://www.zhaw.ch/en/engineering/study/bachelors-degree-programmes/computer-science#c12683' }, { label: 'Diploma & grades', url: '/certificates/bsc-diploma.pdf' }] }
]

// Shown under "Now". Only certificates meant for sharing link their PDF
export const certifications: { name: string, issuer: string, date: string, pdf?: string }[] = [
  { name: 'ISTQB Certified Tester, Foundation Level (CTFL v4.0)', issuer: 'Swiss Testing Board · iSQI', date: '04/2026', pdf: '/certificates/istqb-ctfl.pdf' },
  { name: 'Certified Professional for Software Architecture, Foundation Level', issuer: 'iSAQB · iSQI', date: '12/2025', pdf: '/certificates/cpsa-foundation-level.pdf' },
  { name: 'Certified Professional for Requirements Engineering, Foundation Level', issuer: 'IREB · iSQI', date: '10/2025', pdf: '/certificates/cpre-foundation-level.pdf' },
  { name: 'English C2 (Proficiency)', issuer: 'EF International School of English, Sydney', date: '2017', pdf: '/certificates/english-c2.pdf' }
]

// Draft in the first person - to be reviewed by Michal
export const beyond = {
  heading: 'Mum. Engineer. Woman in robotics.',
  text: "Robotics still has far too few women in it, and I want that to change. I want girls to see someone like them building robots, so they believe in themselves and dare to dream big. That is also why I am founding the ZHAW Robotics & AI Club: a place where anyone curious can build, break and fix robots together."
}

export const skills: { label: string, items: string }[] = [
  { label: 'Robotics', items: 'ROS 2, Gazebo, MoveIt 2, Nav2' },
  { label: 'Agentic AI', items: 'LiteLLM, MCP, multi-agent orchestration' },
  { label: 'Backend', items: 'Java, Spring Boot, Python, PostgreSQL' },
  { label: 'Frontend', items: 'TypeScript, React, Svelte, Vue' },
  { label: 'Infrastructure', items: 'Docker, GitHub Actions, Nginx' }
]
