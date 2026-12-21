import type { KeyboardEvent } from 'react'

/** Arrow keys are scoped to the focused list; never hijack page/form keys. */
export function moveListFocus(event: KeyboardEvent<HTMLElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  const links = [...event.currentTarget.querySelectorAll<HTMLAnchorElement>('a[data-menu-item]')]
  const current = links.findIndex(link => link === document.activeElement)
  if (current < 0) return
  let next = current
  if (event.key === 'ArrowDown') next = (current + 1) % links.length
  else if (event.key === 'ArrowUp') next = (current - 1 + links.length) % links.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = links.length - 1
  else return
  event.preventDefault()
  links[next]?.focus()
}
