// The Playbook's nine categories, in display order. Play files (in the curia repo's plays/
// folder) name a category by its id. `icon` is a Lucide icon name; `color` is the card stripe,
// chosen as mid-tones that sit on the site's cream background (--m-bg) beside its teal and gold.
export const CATEGORIES = [
  { id: 'briefings', label: 'Briefings', icon: 'sun', color: '#c2873a' },
  { id: 'email', label: 'Email', icon: 'mail', color: '#3f6e8c' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar', color: '#2f6b6b' },
  { id: 'people', label: 'People', icon: 'users', color: '#b5566b' },
  { id: 'travel', label: 'Travel', icon: 'plane', color: '#4c7db5' },
  { id: 'projects', label: 'Projects', icon: 'folder-kanban', color: '#6b5b95' },
  { id: 'finance', label: 'Finance', icon: 'wallet', color: '#4f7f4a' },
  { id: 'research', label: 'Research', icon: 'telescope', color: '#8a6a4f' },
  { id: 'health', label: 'Health', icon: 'heart-pulse', color: '#c46a4a' },
]

export const CATEGORY_IDS = CATEGORIES.map((c) => c.id)

export const CATEGORY_BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]))
