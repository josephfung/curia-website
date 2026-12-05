// Whether `pathname` is inside the nav section at `href`, so the header can mark it as the
// current page. Pages under a section count too (an open play at /playbook/<slug>).
export function isCurrentSection(pathname, href) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return path === href || path.startsWith(`${href}/`)
}
