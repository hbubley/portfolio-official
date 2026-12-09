import type { Project } from '../types/project'

/**
 * Your portfolio "database". To add a project:
 *  1. Put images in /public/projects/<slug>/
 *  2. Add an entry below. Array order breaks ties between equal dates.
 */
export const projects: Project[] = [
  {
    slug: 'cointerview',
    title: 'Cointerview',
    summary: 'Job-search tracker and interview prep. A kanban pipeline, a calendar, and per-role prep built from the user’s résumé and repos.',
    description: [
      'Full-stack TypeScript: a React + Vite client styled with Tailwind CSS v4, and a Fastify API with Prisma on Neon Postgres. Add a company, pick the role from its live job board, track it from application to offer, then close it out with how it ended and how far it got.',
      'Each company gets a research summary, the job’s tech stack, prep documents, notes and every interview round. Claude matches the user’s experience to the job description and suggests what to highlight. A History view keeps every opportunity, open and closed, with a count of how far each one got.',
    ],
    highlights: [
      'Job lookup across the Greenhouse, Lever and Ashby APIs',
      'Tech stack parsed from job descriptions without an LLM',
      'Résumé (PDF and Word) and repo analysis to build a profile',
      'Google OAuth 2.0 with PKCE: invite-only sign-in and httpOnly sessions',
      'Separate Calendar consent with offline refresh tokens for two-way sync',
      'Quiet-card detection that prompts to close opportunities with no movement in 4 days',
    ],
    tags: ['TypeScript', 'React', 'Tailwind', 'Fastify', 'Postgres', 'Prisma', 'OAuth', 'Claude API'],
    cover: '/projects/cointerview/pipeline.jpg',
    coverFit: 'contain',
    images: [
      '/projects/cointerview/pipeline.jpg',
      '/projects/cointerview/company.jpg',
      '/projects/cointerview/job-lookup.jpg',
      '/projects/cointerview/highlights.jpg',
      '/projects/cointerview/calendar.jpg',
      '/projects/cointerview/profile.jpg',
    ],
    links: { repo: 'https://github.com/hbubley/cointerview' },
    featured: true,
    date: '2026-12',
  },
  {
    slug: 'pixbar-host',
    title: 'Pixbar Host',
    summary: 'App platform for a 52×16 LED pixel clock. Write an app in TypeScript; the host schedules it and drives the hardware.',
    description: [
      'A plugin architecture: apps are discovered automatically, run on a scheduler, and return text or pixel draw commands. Swappable drivers send the output to the device over HTTP or print it to a console preview.',
      'Ships with Pip, an animated pixel character whose scene follows the live weather and time of day, plus sports scores, a countdown, a web control panel and an LED preview renderer.',
    ],
    highlights: [
      'Driver abstraction: change firmware without touching apps',
      'Hand-rolled GIF encoder for seamless 40-frame animations',
      'App generator CLI and typed app contract',
    ],
    tags: ['TypeScript', 'Node.js', 'IoT', 'Hardware'],
    cover: '/projects/pixbar-host/pip.gif',
    coverFit: 'contain',
    images: [
      '/projects/pixbar-host/pip.gif',
      '/projects/pixbar-host/pip-scenes.png',
      '/projects/pixbar-host/scores.png',
      '/projects/pixbar-host/apps.png',
    ],
    links: { repo: 'https://github.com/hbubley/pixbar-host' },
    featured: true,
    date: '2026-12',
  },
  {
    slug: 'do-disturb',
    title: 'Do Disturb',
    summary: 'Chrome extension that shows who in my family is free or busy, live from Google Calendar.',
    description: [
      'A Manifest V3 extension. A background service worker polls the Google Calendar API and works out a live status for each person.',
      'No backend: it uses a read-only OAuth scope, and all data stays in the browser.',
    ],
    highlights: [
      'Status engine handles all-day, declined, tentative and quiet-hours events',
      'Toolbar badge shows how many people are free, updated every minute',
      'Demo mode for trying it without connecting a calendar',
    ],
    tags: ['JavaScript', 'Chrome Extension', 'Google Calendar API', 'OAuth'],
    cover: '/projects/do-disturb/popup.png',
    coverFit: 'contain',
    images: ['/projects/do-disturb/popup.png', '/projects/do-disturb/details.png'],
    links: { repo: 'https://github.com/hbubley/do-disturb' },
    featured: true,
    date: '2026-12',
  },
  {
    slug: 'chat-tracker',
    title: 'Chat Tracker',
    summary: 'Turns AI chat history into organized projects, with Claude-generated summaries and reusable skills.',
    description: [
      'Syncs Claude Code sessions and claude.ai exports into plain markdown. Flag a chat to make it a project with its own context and outcomes.',
      'A zero-dependency Node server with a React UI styled with Tailwind CSS v4. No database.',
    ],
    highlights: [
      'Idempotent sync that keeps tracking chats after they move',
      'One-click summaries, skills and plans with Claude',
    ],
    tags: ['React', 'Node.js', 'Tailwind', 'Claude API'],
    cover: '/projects/chat-tracker/project.jpg',
    images: [
      '/projects/chat-tracker/project.jpg',
      '/projects/chat-tracker/chat.jpg',
      '/projects/chat-tracker/paste.jpg',
    ],
    links: { repo: 'https://github.com/hbubley/chat-tracker' },
    featured: true,
    date: '2026-12',
  },
  {
    slug: 'claude-skills',
    title: 'Claude Skills',
    summary: 'Three Claude Code agent skills: a résumé editor, a mock-interview coach and a README generator, with an eval suite.',
    description: [
      'Each skill is a prompt plus references and scripts, symlinked into Claude Code so edits take effect immediately.',
      'The résumé editor proposes numbered edits, applies only the ones approved, and rebuilds an ATS-friendly PDF or Word file with Python. The interview coach runs a timed problem, tests the solution and logs a rubric score. The README generator reads the codebase, outlines first, then writes.',
    ],
    highlights: [
      'Eval suite: 3 test cases with 18 graders (no invented facts, original file kept, only approved edits)',
      'Python tooling to extract, edit and rebuild PDF and .docx résumés',
      'ATS-safe output: one column, real text, standard headings',
    ],
    tags: ['Claude Code', 'AI Agents', 'Prompt Engineering', 'Python', 'Evals'],
    links: { repo: 'https://github.com/hbubley/claude-skills' },
    date: '2026-12',
  },
]

export const sortedProjects = [...projects].sort((a, b) => b.date.localeCompare(a.date))

export const allTags = [...new Set(projects.flatMap((p) => p.tags))].sort()

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
