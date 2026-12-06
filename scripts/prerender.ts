/**
 * Post-build step: writes one HTML file per route with its own <title>,
 * description, canonical URL and Open Graph tags, so shared links get the
 * right preview card. The page body is still rendered by React.
 *
 * Also writes 404.html (served with a real 404 status by Vercel) and
 * sitemap.xml. Run after `vite build`: node scripts/prerender.ts
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { projects } from '../src/data/projects.ts'
import { pageTitle, routeMeta, SITE_URL } from '../src/data/meta.ts'

const dist = join(import.meta.dirname, '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const DEFAULT_IMAGE = `${SITE_URL}/og.png`

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

interface Page {
  path: string
  title: string
  description: string
  image?: string
  noindex?: boolean
}

function render({ path, title, description, image = DEFAULT_IMAGE, noindex }: Page) {
  const url = `${SITE_URL}${path}`
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(description)}`)
    .replace(/(<meta property="og:image" content=")[^"]*/, `$1${image}`)
  if (image !== DEFAULT_IMAGE) {
    // The default og.png is 1200x630; project screenshots are not.
    html = html.replace(/\s*<meta property="og:image:(width|height)"[^>]*>/g, '')
  }
  if (noindex) {
    html = html
      .replace(/\s*<link rel="canonical"[^>]*>/, '')
      .replace('</head>', '  <meta name="robots" content="noindex" />\n  </head>')
  }
  return html
}

function write(file: string, html: string) {
  const out = join(dist, file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}

const pages: Page[] = [
  ...Object.entries(routeMeta).map(([path, m]) => ({
    path,
    title: pageTitle(m.name),
    description: m.description,
  })),
  ...projects.map((p) => ({
    path: `/projects/${p.slug}`,
    title: pageTitle(p.title),
    description: p.summary,
    // Social cards need a still image; skip GIF covers.
    image: p.cover && /\.(png|jpe?g)$/i.test(p.cover) ? `${SITE_URL}${p.cover}` : undefined,
  })),
]

// With cleanUrls in vercel.json, /about is served from about.html.
for (const page of pages) {
  write(page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`, render(page))
}

write(
  '404.html',
  render({ path: '/404', title: pageTitle('Not found'), description: 'Nothing here.', noindex: true }),
)

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join('\n')}
</urlset>
`
write('sitemap.xml', sitemap)

console.log(`prerender: ${pages.length} pages, 404.html, sitemap.xml`)
