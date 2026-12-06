export interface Project {
  /** URL segment: /projects/<slug> */
  slug: string
  title: string
  /** One-liner shown on cards */
  summary: string
  /** Paragraphs shown on the detail page */
  description: string[]
  /** Bullet list of notable features */
  highlights?: string[]
  /** Tech/skill tags, used for filtering */
  tags: string[]
  /** Path under /public, e.g. "/projects/foo/cover.png". Falls back to a generated cover. */
  cover?: string
  /** 'contain' shows the whole image centered on a sand block (for tall or very wide shots) */
  coverFit?: 'cover' | 'contain'
  /** Extra screenshots for the gallery */
  images?: string[]
  links?: { live?: string; repo?: string }
  featured?: boolean
  /** "YYYY-MM", used for sorting */
  date: string
}
