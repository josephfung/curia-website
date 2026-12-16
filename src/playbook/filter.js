import { CATEGORY_IDS } from './categories.js'

const categoryRank = (id) => {
  const i = CATEGORY_IDS.indexOf(id)
  return i === -1 ? CATEGORY_IDS.length : i
}

// Category order, then each play's `order`, then title. Returns a new array.
export function sortPlays(plays) {
  return [...plays].sort(
    (a, b) =>
      categoryRank(a.category) - categoryRank(b.category) ||
      a.order - b.order ||
      a.title.localeCompare(b.title),
  )
}

// Case-insensitive search over title, summary, helpful_when, tags and prompt; every word must match somewhere.
// Keeps the input order.
// `kind` is 'built-in' (what Curia already does), 'play' (prompts to copy) or null (both).
export function filterPlays(plays, { category, q, kind = null }) {
  const words = (q ?? '').toLowerCase().split(/\s+/).filter(Boolean)
  return plays.filter((p) => {
    if (category && p.category !== category) return false
    if (kind === 'built-in' && !p.builtIn) return false
    if (kind === 'play' && p.builtIn) return false
    if (words.length === 0) return true
    const haystack = `${p.title}\n${p.summary}\n${p.helpfulWhen ?? ''}\n${(p.tags ?? []).join(' ')}\n${p.prompt}`.toLowerCase()
    return words.every((w) => haystack.includes(w))
  })
}
