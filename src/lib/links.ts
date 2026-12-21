import type { ContactLink } from '../content'

export function externalHref(value: string | null): string | undefined {
  if (!value) return undefined
  try { const url = new URL(value); return ['http:', 'https:'].includes(url.protocol) ? url.href : undefined } catch { return undefined }
}
export function contactHref(link: ContactLink) {
  if (!link.value) return undefined
  if (link.kind === 'email') return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(link.value) ? `mailto:${link.value}` : undefined
  return externalHref(link.value)
}
export function documentHref(value: string | null) {
  if (!value) return undefined
  const external = externalHref(value)
  if (external) return external
  if (value.startsWith('//') || value.includes(':')) return undefined
  try { return new URL(value, document.baseURI).href } catch { return undefined }
}
