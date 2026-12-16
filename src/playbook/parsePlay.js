// Parses one play file: flat `key: value` front matter between `---` lines, then the prompt.
// Pure ESM with no Node or browser APIs, so both the build plugin and the page can use it.
// The format is defined in the curia repo's plays/README.md.

const TEXT_FIELDS = ['title', 'category', 'when', 'icon', 'summary']

function unquote(value) {
  const first = value[0]
  if (value.length >= 2 && (first === '"' || first === "'") && value.at(-1) === first) {
    return value.slice(1, -1)
  }
  return value
}

export function parsePlay(slug, raw) {
  const text = raw.replace(/\r\n/g, '\n')
  const match = /^---\n([\s\S]*?)\n---(?:\n|$)([\s\S]*)$/.exec(text)
  if (!match) throw new Error(`${slug}.md: no front matter`)

  const data = {}
  for (const line of match[1].split('\n')) {
    const at = line.indexOf(': ')
    if (at === -1) continue
    data[line.slice(0, at).trim()] = unquote(line.slice(at + 2).trim())
  }

  return {
    slug,
    title: data.title,
    category: data.category,
    when: data.when,
    icon: data.icon,
    order: data.order === undefined ? undefined : Number(data.order),
    summary: data.summary,
    // Optional: who the play suits, shown in the pop-up. Curia matches on it too.
    ...(data.helpful_when ? { helpfulWhen: data.helpful_when } : {}),
    // Optional, open-ended and comma-separated (basics, advanced, ...): any tag is fine.
    tags: (data.tags ?? '').split(',').map((t) => t.trim()).filter(Boolean),
    // A built-in documents something Curia already does; its body is a description, not a
    // prompt to copy. Anything but "true" is reported by validatePlay.
    builtIn: data.built_in === 'true',
    ...(data.built_in !== undefined && data.built_in !== 'true' ? { builtInRaw: data.built_in } : {}),
    prompt: match[2].trim(),
  }
}

// Returns one message per problem, each naming the file and the field.
export function validatePlay(play, { categoryIds, iconExists }) {
  const file = `${play.slug}.md`
  const problems = []

  for (const field of TEXT_FIELDS) {
    if (typeof play[field] !== 'string' || play[field].trim() === '') problems.push(`${file}: ${field} is missing`)
  }
  if (play.order === undefined) problems.push(`${file}: order is missing`)
  else if (!Number.isInteger(play.order)) problems.push(`${file}: order must be an integer`)
  if (!play.prompt) problems.push(`${file}: prompt is missing`)
  if (play.builtInRaw !== undefined) problems.push(`${file}: built_in must be true when present`)

  if (typeof play.category === 'string' && play.category && !categoryIds.includes(play.category)) {
    problems.push(`${file}: category "${play.category}" is not one of ${categoryIds.join(', ')}`)
  }
  // Icon names end up in generated JS source, so check their shape before anything else.
  if (typeof play.icon === 'string' && play.icon) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(play.icon)) {
      problems.push(`${file}: icon "${play.icon}" must be lowercase-kebab (a-z, 0-9, -)`)
    } else if (!iconExists(play.icon)) {
      problems.push(`${file}: icon "${play.icon}" is not a Lucide icon`)
    }
  }
  return problems
}
