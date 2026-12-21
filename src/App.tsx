import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile, screenNavigation } from './content'
import type { ProjectCategory } from './content'
import Hero from './components/Hero'
import InterfaceMotion from './components/InterfaceMotion'
import { ScreenView, screenTitle } from './components/Screens'
import { Link, RouterProvider, useReducedMotion, useRouter } from './lib/router'

function Navigation({ hidden = false }: { hidden?: boolean }) {
  const { path, back } = useRouter()
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) { event.preventDefault(); setOpen(false); toggle.current?.focus() }
    }
    const outside = (event: PointerEvent) => { if (!header.current?.contains(event.target as Node)) setOpen(false) }
    const resize = () => { if (innerWidth > 760) setOpen(false) }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', outside)
    window.addEventListener('resize', resize)
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside); window.removeEventListener('resize', resize) }
  }, [open])
  if (hidden) return null
  return <header className="site-header route-header" ref={header} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}><div className="nav-inner wrap">
    <Link to="/" className="brand" aria-label={`${profile.name}, main menu`} onClick={() => setOpen(false)}><span className="brand-mark" aria-hidden="true">sa<span>.</span></span><span className="brand-name">{profile.name.split(' ').map((word, index) => <span key={`${word}-${index}`}>{word.toUpperCase()}</span>)}</span></Link>
    {path !== '/' && <button type="button" className="header-back" onClick={back}>← Back</button>}
    <span className="header-file" aria-hidden="true"><span>{path === '/' ? 'PORTFOLIO' : 'SCREEN'}</span> / {path === '/' ? 'DEVELOPER FILE' : screenTitle(path).toUpperCase()}</span>
    <button ref={toggle} className={`menu-toggle ${open ? 'is-open' : ''}`} type="button" aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}><span>{open ? 'Close' : 'Menu'}</span><span className="menu-bars" aria-hidden="true"><i /><i /></span></button>
    <nav id="primary-navigation" className={`primary-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">{screenNavigation.map((item, i) => {
      const isActive = path === item.to || path.startsWith(`${item.to}/`)
      const isExtra = ['/resume', '/github', '/socials'].includes(item.to)
      return <Link key={item.to} to={item.to} className={`${isActive ? 'active' : ''} ${isExtra ? 'nav-extra' : ''}`} aria-current={isActive ? 'page' : undefined} onClick={() => setOpen(false)}><span className="nav-index">0{i + 1}</span>{item.to === '/skills' ? 'Skills' : item.to === '/projects' ? 'Projects' : item.label}</Link>
    })}<Link className="nav-cta" to="/" onClick={() => setOpen(false)}>Main menu <span aria-hidden="true">↗</span></Link></nav>
  </div></header>
}

function homeTarget(path: string) {
  return `/${path.split('/').filter(Boolean)[0] || 'about'}`
}
function PortfolioApp() {
  const { path, back } = useRouter()
  const reduced = useReducedMotion()
  const [displayPath, setDisplayPath] = useState(path)
  const [phase, setPhase] = useState('enter')
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All')
  const main = useRef<HTMLElement>(null)
  const previousDisplay = useRef(path)
  useEffect(() => {
    if (reduced) { setDisplayPath(path); setPhase('idle'); return }
    if (path === displayPath) {
      setPhase('enter')
      const idle = window.setTimeout(() => setPhase('idle'), 360)
      return () => clearTimeout(idle)
    }
    setPhase('exit')
    const swap = window.setTimeout(() => { setDisplayPath(path); setPhase('enter') }, 120)
    const idle = window.setTimeout(() => setPhase('idle'), 520)
    return () => { clearTimeout(swap); clearTimeout(idle) }
  }, [path, reduced])
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    const previous = previousDisplay.current
    const title = screenTitle(displayPath)
    document.title = `${title} — ${profile.name}`
    const description = displayPath === '/' ? profile.intro : `${title} — ${profile.name}, ${profile.role} from ${profile.location}.`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    let frame = 0
    if (previous !== displayPath || displayPath !== '/') {
      frame = requestAnimationFrame(() => {
        if (displayPath === '/') {
          const target = [...document.querySelectorAll<HTMLAnchorElement>('.chapter-link')].find(link => link.dataset.route === homeTarget(previous))
          if (target) {
            target.focus({ preventScroll: true })
            const belowViewport = target.getBoundingClientRect().bottom - window.innerHeight + 24
            if (belowViewport > 0) window.scrollBy({ top: belowViewport, behavior: 'instant' })
          } else main.current?.focus({ preventScroll: true })
        } else document.getElementById('screen-title')?.focus({ preventScroll: true })
      })
    }
    previousDisplay.current = displayPath
    return () => cancelAnimationFrame(frame)
  }, [displayPath])
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.repeat || event.defaultPrevented || path === '/') return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, select, [contenteditable="true"]') || document.querySelector('.primary-nav.is-open, dialog[open]')) return
      event.preventDefault()
      back()
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [path, back])
  return <div className="portfolio-app" data-screen={displayPath === '/' ? 'home' : 'content'}><a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus() }}>Skip to content</a>{path !== '/photography' && displayPath !== '/photography' && <InterfaceMotion path={path} />}<Navigation hidden={displayPath === '/photography'} /><main id="main-content" ref={main} tabIndex={-1} aria-label="Portfolio screen"><div className={`screen-stage phase-${phase}`} aria-busy={phase === 'exit'} data-view={displayPath}>{displayPath === '/' ? <Hero /> : <ScreenView key={displayPath} path={displayPath} filter={filter} setFilter={setFilter} />}</div></main></div>
}

export default function App() {
  return <RouterProvider><PortfolioApp /></RouterProvider>
}

