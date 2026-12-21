import { useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { screenNavigation } from '../content'
import { Link } from '../lib/router'

const sections = screenNavigation

/** A route-link list with optional, locally scoped game-menu keys. */
export default function HeroMenu() {
  const [selected, setSelected] = useState(0)
  const links = useRef<(HTMLAnchorElement | null)[]>([])
  function move(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const focused = links.current.findIndex(link => link === document.activeElement)
    if (focused < 0) return
    let next = focused
    if (event.key === 'ArrowDown') next = (focused + 1) % sections.length
    else if (event.key === 'ArrowUp') next = (focused - 1 + sections.length) % sections.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = sections.length - 1
    else return
    event.preventDefault()
    setSelected(next)
    links.current[next]?.focus()
  }
  return <nav className="hero-menu chapter-menu" aria-label="Explore the portfolio" aria-describedby="chapter-keyboard-help" onKeyDown={move}>
    <span className="hero-menu-label">SELECT YOUR NEXT CHAPTER</span>
    <div className="chapter-menu-items">{sections.map((section, index) => <Link
      key={section.to}
      ref={element => { links.current[index] = element }}
      to={section.to}
      className={`chapter-link ${section.label.length > 14 ? 'chapter-link-long' : ''} ${selected === index ? 'is-selected' : ''}`}
      style={{ '--row-tilt': section.tilt, '--row-offset': section.offset, '--row-index': index } as CSSProperties}
      onPointerEnter={event => { if (event.pointerType !== 'touch') setSelected(index) }}
      onFocus={() => setSelected(index)}
      onClick={() => setSelected(index)}
    ><span className="chapter-marker" aria-hidden="true" /><span className="chapter-number" aria-hidden="true">0{index + 1}</span><span className="chapter-label">{section.label}</span><span className="chapter-arrow" aria-hidden="true">↗</span></Link>)}</div>
    <p className="chapter-summary">{sections[selected].description}</p>
    <p id="chapter-keyboard-help" className="chapter-keyboard-help"><span><kbd>↑ ↓</kbd> Select</span><span><kbd>Enter</kbd> Open</span><span className="chapter-scroll-hint">Tab to focus</span></p>
  </nav>
}
