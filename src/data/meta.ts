/**
 * Per-page <title> and description. Shared by the app (document.title) and
 * scripts/prerender.ts (static HTML per route), so keep this file free of
 * runtime imports.
 */
export const SITE_URL = 'https://haleybubley.com'
export const SITE_NAME = 'Haley Bubley'

export const pageTitle = (name?: string) => (name ? `${name} · ${SITE_NAME}` : `${SITE_NAME} · Senior Software Engineer`)

export const routeMeta: Record<string, { name?: string; description: string }> = {
  '/': {
    description: 'Haley Bubley, senior software engineer. Real-time systems, IoT infrastructure and AI tools.',
  },
  '/experience': {
    name: 'Experience',
    description: 'Work history: Flock Safety, Atmosphere TV and Patient Pattern, plus a granted patent for real-time trivia.',
  },
  '/projects': {
    name: 'Projects',
    description: 'Things Haley Bubley has built: AI tools, IoT apps and full-stack TypeScript projects.',
  },
  '/about': {
    name: 'About',
    description: 'About Haley Bubley: skills, background and how to get in touch.',
  },
}
