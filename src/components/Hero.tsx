import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { profile } from '../content'
import HeroMenu from './HeroMenu'
import { Link } from '../lib/router'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const fine = matchMedia('(pointer: fine)')
    let frame = 0
    let x = 0
    let y = 0
    const render = () => {
      frame = 0
      const visible = element.getBoundingClientRect()
      if (reduced.matches || !fine.matches || visible.bottom < 0) return
      element.style.setProperty('--pointer-x', `${x}px`)
      element.style.setProperty('--pointer-y', `${y}px`)
      element.style.setProperty('--scroll-y', `${Math.min(28, Math.max(0, -visible.top * 0.045))}px`)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(render) }
    const pointer = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const rect = element.getBoundingClientRect()
      x = ((event.clientX - rect.left) / rect.width - 0.5) * 12
      y = ((event.clientY - rect.top) / rect.height - 0.5) * 8
      schedule()
    }
    const reset = () => {
      x = 0; y = 0
      element.style.setProperty('--pointer-x', '0px')
      element.style.setProperty('--pointer-y', '0px')
      element.style.setProperty('--scroll-y', '0px')
    }
    element.addEventListener('pointermove', pointer)
    element.addEventListener('pointerleave', reset)
    window.addEventListener('scroll', schedule, { passive: true })
    reduced.addEventListener('change', reset)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', pointer)
      element.removeEventListener('pointerleave', reset)
      window.removeEventListener('scroll', schedule)
      reduced.removeEventListener('change', reset)
    }
  }, [])
  return <section ref={ref} className="hero hero-start" id="top" aria-labelledby="hero-title">
    <div className="hero-scene" style={{ backgroundImage: `url(${import.meta.env.BASE_URL}menu-environment.svg)` }} aria-hidden="true" />
    <div className="hero-orbit hero-orbit-one" aria-hidden="true" /><div className="hero-orbit hero-orbit-two" aria-hidden="true" />
    <div className="hero-ghost-menu" aria-hidden="true">{['DEVELOPER', 'ABOUT', 'PROJECTS', 'SKILLS', 'EXPERIENCE', 'CONTACT'].map(word => <span key={word}>{word}</span>)}</div>
    <div className="hero-topline"><span>PERSONAL FILE / {profile.location.toUpperCase()}</span><span>BUILD SOMETHING USEFUL.</span></div>
    <div className="hero-figure" aria-hidden="true"><div className="hero-figure-depth"><img src={`${import.meta.env.BASE_URL}builder-study.svg`} width="620" height="820" alt="" fetchPriority="high" /><div className="figure-outline" /></div></div>
    <div className="hero-vertical-label" aria-hidden="true">CURIOUS MIND / PRACTICAL CODE</div>
    <div className="hero-title-block">
      <p className="hero-file-label"><span className="status-dot" />{profile.role.toUpperCase()}</p>
      <h1 id="hero-title" aria-label={profile.name}>{profile.name.split(' ').map((word, i) => <span className="name-line" key={`${word}-${i}`} style={{ '--line-index': i } as CSSProperties}><span>{word}</span></span>)}</h1>
      <q className="hero-title-caption">{profile.quote}</q>
    </div>
    <HeroMenu />
    <div className="hero-bio"><p className="hero-manifesto">PRACTICAL SOFTWARE.<br /><em>ALWAYS LEARNING.</em></p><p className="hero-intro">{profile.intro}</p><div className="hero-actions"><Link to="/projects" className="button button-primary">Explore my work <span aria-hidden="true">↗</span></Link><Link to="/contact" className="text-link">Contact me <span aria-hidden="true">→</span></Link></div></div>
    <div className="figure-note" aria-hidden="true"><span>FIGURE STUDY / ORIGINAL ART</span><span>ABSTRACT ILLUSTRATION. NOT A PORTRAIT.</span></div>
    <div className="hero-footer"><span><span className="control-key" aria-hidden="true">↑↓</span> SELECT A SCREEN</span><span className="hero-footer-middle">IDEAS → INTERFACES → ITERATION</span><Link to="/about"><span className="control-key" aria-hidden="true">01</span> Enter portfolio <span aria-hidden="true">↗</span></Link></div>
  </section>
}
