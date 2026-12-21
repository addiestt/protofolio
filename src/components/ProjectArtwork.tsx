import type { CSSProperties } from 'react'
import type { Project } from '../content'

export default function ProjectArtwork({ variant }: { variant: Project['artwork'] }) {
  const mobile = ['flutter', 'calculator', 'complaint'].includes(variant)
  const tags: Record<Project['artwork'], string> = { sarpras: 'REPORT → TRACK → FOLLOW UP', rooms: 'BOOKINGS / CLASSES / AVAILABILITY', heges: 'DEPTH / HANDS / VISUAL EXPERIMENTS', flutter: 'STATE / LOCAL DATA / LEARNING', calculator: 'FLUTTER / SCHOOL PROJECT', complaint: 'MOBILE ↔ WEB API', database: 'USERS / BOOKS / RELATIONSHIPS', portfolio: 'SCREENS / CONTENT / INTERACTION' }
  return <div className={`project-art artwork-${variant}${mobile && variant !== 'flutter' ? ' artwork-flutter' : ''}`} aria-hidden="true">
    <span className="artwork-tag">{tags[variant]}</span>
    {variant === 'sarpras' && <><div className="report-sheet sheet-back" /><div className="report-sheet sheet-front"><span className="sheet-symbol">!</span><span className="sheet-line" /><span className="sheet-line short" /><span className="sheet-status">REPORT / TRACK</span></div><span className="artwork-word">SPEAK<br />UP.</span></>}
    {variant === 'rooms' && <><div className="room-grid"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="room-door"><span>↗</span></div><span className="artwork-word">MAKE<br />ROOM.</span></>}
    {variant === 'heges' && <><div className="scan-orbit" /><div className="scan-orbit scan-orbit-two" /><div className="point-cloud">{Array.from({ length: 35 }, (_, i) => <i key={i} style={{ '--x': `${(i * 23) % 145}px`, '--y': `${(i * 31) % 138}px` } as CSSProperties} />)}</div><span className="artwork-word">BEYOND<br />2D.</span><span className="scan-label">EXPERIMENT IN PROGRESS</span></>}
    {mobile && <><div className="phone phone-back"><span>+</span></div><div className="phone phone-front"><span>{variant === 'calculator' ? '+' : variant === 'complaint' ? '↔' : '✓'}</span><i /><i /><i /></div><span className="artwork-word">{variant === 'complaint' ? <>MAKE<br />CONTACT.</> : variant === 'calculator' ? <>MAKE<br />SENSE.</> : <>TRY.<br />BUILD.</>}</span></>}
    {variant === 'database' && <><div className="database-connector" /><div className="database-table"><span>USERS / BOOKS</span><i /><i /><i /></div><div className="database-table database-table-two"><span>LOANS</span><i /><i /></div><span className="artwork-word">LINK<br />THE DATA.</span></>}
    {variant === 'portfolio' && <><div className="purpose-orbit" /><span className="purpose-star">✳</span><span className="artwork-word">MAKE<br />IT CLEAR.</span></>}
    <span className="artwork-disclaimer">CONCEPT GRAPHIC / NOT AN APP SCREENSHOT</span>
  </div>
}
