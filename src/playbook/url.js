import { CATEGORY_IDS } from './categories.js'

// The Playbook keeps its state in the URL so any view can be shared:
//   /playbook/<slug>?category=<id>&q=<text>
// Unknown slugs and categories are ignored rather than treated as errors, so stale or
// hand-edited links still land on a working page.
function decodeSegment(segment) {
  try {
    return decodeURIComponent(segment)
  } catch {
    // A malformed escape can't be a real slug: treat it like any unknown slug.
    return null
  }
}

export function readPlaybookUrl(pathname, search, knownSlugs) {
  const match = /^\/playbook\/([^/]+)\/?$/.exec(pathname)
  const slug = match ? decodeSegment(match[1]) : null
  const params = new URLSearchParams(search)
  const category = params.get('category')
  const kind = params.get('kind')
  return {
    slug: slug && knownSlugs.has(slug) ? slug : null,
    category: category && CATEGORY_IDS.includes(category) ? category : null,
    q: params.get('q') ?? '',
    kind: KINDS.includes(kind) ? kind : null,
  }
}

export const KINDS = ['play', 'built-in']

export function playbookHref({ slug, category, q, kind } = {}) {
  const params = new URLSearchParams()
  if (category) params.set('category', category)
  if (kind) params.set('kind', kind)
  if (q && q.trim()) params.set('q', q)
  const query = params.toString()
  return `/playbook${slug ? `/${encodeURIComponent(slug)}` : ''}${query ? `?${query}` : ''}`
}
