import { createContext, forwardRef, useContext, useEffect, useSyncExternalStore } from 'react'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

const routeEvent = 'satria:route'
const stateKey = '__satriaPortfolioIndex'

export function readRoute() {
  const hash = window.location.hash.slice(1)
  return hash ? (hash.startsWith('/') ? hash : '/not-found') : '/'
}
function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener)
  window.addEventListener('popstate', listener)
  window.addEventListener(routeEvent, listener)
  return () => {
    window.removeEventListener('hashchange', listener)
    window.removeEventListener('popstate', listener)
    window.removeEventListener(routeEvent, listener)
  }
}
function stateObject(): Record<string, unknown> {
  return typeof history.state === 'object' && history.state !== null ? history.state : {}
}
export function parentRoute(path: string) {
  const parts = path.split('/').filter(Boolean)
  return parts.length > 1 ? `/${parts.slice(0, -1).join('/')}` : '/'
}
function navigate(to: string, replace = false) {
  if (!to.startsWith('/') || to.startsWith('//')) throw new Error('Expected a local screen route')
  if (to === readRoute()) return
  const state = stateObject()
  const index = typeof state[stateKey] === 'number' ? state[stateKey] as number : 0
  const next = { ...state, [stateKey]: replace ? index : index + 1 }
  const url = `${location.pathname}${location.search}#${to}`
  if (replace) history.replaceState(next, '', url)
  else history.pushState(next, '', url)
  window.dispatchEvent(new Event(routeEvent))
}
function back() {
  const index = stateObject()[stateKey]
  if (typeof index === 'number' && index > 0) history.back()
  else navigate(parentRoute(readRoute()), true)
}
const RouterContext = createContext<{ path: string; navigate: typeof navigate; back: typeof back } | null>(null)

export function RouterProvider({ children }: { children: ReactNode }) {
  const path = useSyncExternalStore(subscribe, readRoute, () => '/')
  useEffect(() => {
    const state = stateObject()
    if (typeof state[stateKey] !== 'number') history.replaceState({ ...state, [stateKey]: 0 }, '', `${location.pathname}${location.search}#${path}`)
    else if (!location.hash) history.replaceState(state, '', `${location.pathname}${location.search}#/`)
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => { history.scrollRestoration = previous }
  }, []) // Initialize the current browser entry once; navigation is handled above.
  return <RouterContext.Provider value={{ path, navigate, back }}>{children}</RouterContext.Provider>
}
export function useRouter() {
  const router = useContext(RouterContext)
  if (!router) throw new Error('Screen links must be inside RouterProvider')
  return router
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> { to: string }
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ to, onClick, target, ...props }, ref) {
  const router = useRouter()
  return <a {...props} ref={ref} href={`#${to}`} data-route={to} target={target} onClick={event => {
    onClick?.(event)
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || (target && target !== '_self') || props.download !== undefined) return
    event.preventDefault()
    router.navigate(to)
  }} />
})

const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
function subscribeMotion(listener: () => void) {
  reducedMedia.addEventListener('change', listener)
  return () => reducedMedia.removeEventListener('change', listener)
}
export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => reducedMedia.matches, () => false)
}
