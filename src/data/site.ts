export const site = {
  name: 'Haley Bubley',
  role: 'Senior Software Engineer',
  location: 'Austin, TX · Remote',
  /** Hero line under the headline. Short and declarative. */
  tagline: '6+ years building real-time systems, IoT infrastructure and AI tools. Hard problems welcome.',
  about: [
    'I am a full-stack engineer who likes owning hard systems end to end.',
    'At Flock Safety I built services and health monitoring for a fleet of 500,000+ IoT devices. At Atmosphere I led a real-time trivia platform used in 50,000+ venues, and I am a named inventor on its patent.',
    'On my own time I build AI tools with Claude.',
  ],
  github: 'https://github.com/hbubley',
  email: 'haleybubley@gmail.com',
  linkedin: 'https://www.linkedin.com/in/haleybubley',
  resume: '', // e.g. "/resume.pdf" (drop the file in /public)
}

export const experience = [
  {
    company: 'Flock Safety',
    title: 'Software Engineer III',
    dates: 'Jun 2024 – Dec 2026',
    points: [
      'Low-latency microservices handling 200,000+ API calls per minute from continuously reporting IoT devices.',
      'Device health monitoring for 500,000+ devices: analyzes telemetry to confirm health and flag reporting failures.',
      'Owned FRP tunnel configuration and assignment for remote connectivity across the device fleet.',
      'Agentic QA tool that traces affected code paths, seeds data, runs tests, applies fixes and re-validates, removing manual test planning and data seeding from each feature cycle.',
      'AI-integrated Kanban interface that keeps ticket-specific context across every development stage.',
    ],
  },
  {
    company: 'Atmosphere TV',
    title: 'Senior Software Engineer / Tech Lead',
    dates: 'Sep 2022 – May 2024',
    points: [
      'Led a real-time, multi-app trivia platform deployed to 50,000+ venues.',
      'Architected game-state and player data; NestJS, Redis, AWS and Pusher backend.',
      'Drove test-driven development to about 90% coverage; shipped apps for iOS, Android, Android TV and tvOS.',
      'Led sprint planning, backlog refinement and technical task breakdown.',
    ],
  },
  {
    company: 'Patient Pattern (acq. by PointClickCare)',
    title: 'Front-End Developer',
    dates: 'Mar 2020 – Sep 2022',
    points: [
      'Migrated critical features of a legacy HTML/jQuery app to React.',
      'Built a React care planning interface with customizable templates for assisted living teams.',
      'Integrated third-party services, including speech transcription, into healthcare web apps.',
      'Built a full-featured React Native app on my own, owning the mobile lifecycle end to end.',
    ],
  },
]

export const patent = {
  number: 'US 12,734,452 B2',
  title: 'Interactive trivia',
  granted: 'Sep 2026',
  summary:
    'A server-authoritative trivia system: one clock schedules every event for all players and scores answers by server time, rejecting answers outside a latency threshold. Fair play and anti-cheat at venue scale.',
  url: 'https://patents.google.com/patent/US12734452B2/en',
}

export const skills = [
  { group: 'Languages', items: 'TypeScript, JavaScript, Python, SQL' },
  { group: 'Frontend', items: 'React, React Native, Vue, Tailwind' },
  { group: 'Backend', items: 'Node.js, NestJS, Fastify, Django' },
  { group: 'Data & infra', items: 'PostgreSQL, Prisma, Redis, AWS, Docker' },
  { group: 'Practices', items: 'TDD, CI/CD, system design, AI-assisted development' },
]

export const education = 'General Assembly, Full-Stack Software Engineering (2020)'
