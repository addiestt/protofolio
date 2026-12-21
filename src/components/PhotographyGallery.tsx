import { useEffect, useId, useRef, useState } from 'react'
import type { Photograph } from '../content'

function PhotoImage({ photo, full = false, priority = false }: { photo: Photograph; full?: boolean; priority?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed ? <span className="photo-unavailable" role="img" aria-label={photo.alt}>Photograph unavailable</span> : <img src={`${import.meta.env.BASE_URL}${photo.src}`} alt={photo.alt} width={photo.width} height={photo.height} loading={full || priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding="async" onError={() => setFailed(true)} />
}

interface GalleryProps { photos: Photograph[]; featuredId?: string; intro?: string }

export default function PhotographyGallery({ photos, featuredId, intro }: GalleryProps) {
  const [category, setCategory] = useState<string | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const collection = useRef<HTMLElement>(null)
  const titleId = useId()
  const collectionId = useId()
  const categories = [...new Set(photos.map(photo => photo.category))]
  const featured = photos.find(photo => photo.id === featuredId) || photos[0]
  const filtered = photos.filter(photo => category === null || photo.category === category)
  const index = filtered.findIndex(photo => photo.id === selected)
  const active = filtered[index]
  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal()
  }, [active])
  function step(direction: number) {
    if (filtered.length) setSelected(filtered[(index + direction + filtered.length) % filtered.length].id)
  }
  if (!photos.length) return <div className="photo-empty">
    <div className="photo-viewfinder" aria-hidden="true"><span className="photo-frame-label">THROUGH THE LENS</span><span className="photo-focus-mark">+</span><span className="photo-frame-note">A MOMENT. A PERSPECTIVE.</span></div>
    <div className="photo-empty-copy"><p className="photo-eyebrow">THE COLLECTION / IN PREPARATION</p><h1 id="screen-title" tabIndex={-1}>Photography</h1><h2>Photographs coming soon.</h2><p>My photography will appear here once the first collection is added.</p><span className="photo-empty-note">No photographs have been published yet.</span></div>
  </div>
  return <div className="photography-gallery">
    <section className="photo-cover" aria-label="Featured photograph">
      <button type="button" className="photo-cover-image" aria-label={`Open featured photograph: ${featured.title}`} aria-haspopup="dialog" onClick={() => { setCategory(null); setSelected(featured.id) }}>
        <PhotoImage key={featured.src} photo={featured} priority />
      </button>
      <div className="photo-cover-caption" aria-hidden="true"><span>{featured.title}</span><span>{featured.category} / Personal work</span></div>
      <div className="photo-cover-bottom">
        <button type="button" className="photo-explore" aria-label="Explore collection" onClick={() => {
          if (!collection.current) return
          window.scrollTo({ top: collection.current.getBoundingClientRect().top + window.scrollY - 32, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
          collection.current.focus({ preventScroll: true })
        }}>Selected work <span aria-hidden="true">↓</span></button>
        <span>Open photograph <span aria-hidden="true">↗</span></span>
      </div>
    </section>
    <section className="photo-collection" ref={collection} tabIndex={-1} aria-labelledby={collectionId}>
      <div className="photo-collection-heading">
        <div><p className="photo-eyebrow">A PERSONAL COLLECTION</p><h1 id="screen-title" tabIndex={-1}>Selected <em>photographs.</em></h1></div>
        <p>{intro || 'Portraits, quiet details, and moments by the coast.'}</p>
      </div>
      <h2 id={collectionId} className="photo-sr-only">Browse photographs</h2>
      <div className="photo-toolbar">
        <div className="photo-filters" role="group" aria-label="Filter photographs"><button type="button" aria-pressed={category === null} onClick={() => setCategory(null)}>All photographs</button>{categories.map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <p className="photo-result-count" role="status">{filtered.length} photograph{filtered.length === 1 ? '' : 's'}</p>
      </div>
      <ul className="photo-grid">{filtered.map(photo => <li key={photo.id} data-orientation={photo.width && photo.height && photo.width < photo.height ? 'portrait' : 'landscape'}>
        <button type="button" className="photo-card" aria-label={`Open ${photo.title}`} aria-haspopup="dialog" onClick={() => setSelected(photo.id)}>
          <span className="photo-card-image" style={{ aspectRatio: photo.width && photo.height ? `${photo.width} / ${photo.height}` : undefined }}><PhotoImage key={photo.src} photo={photo} /><span className="photo-open" aria-hidden="true">↗</span></span>
          <span className="photo-card-copy"><span className="photo-title">{photo.title}</span><span className="photo-category">{photo.category}{photo.location ? ` / ${photo.location}` : ''}</span></span>
        </button>
      </li>)}</ul>
    </section>
    <dialog ref={dialog} className="photo-dialog" aria-labelledby={active ? titleId : undefined} onClose={() => setSelected(null)} onClick={event => {
      if (event.target !== event.currentTarget) return
      const rect = event.currentTarget.getBoundingClientRect()
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.current?.close()
    }} onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); step(event.key === 'ArrowRight' ? 1 : -1) }
    }}>
      {active && <>
        <div className="photo-dialog-bar"><span role="status">{String(index + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}</span><span className="photo-dialog-hint">Use ← → to explore</span><button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close photograph">Close <span aria-hidden="true">×</span></button></div>
        <figure><PhotoImage key={active.src} photo={active} full /><figcaption><div><h2 id={titleId}>{active.title}</h2><p className="photo-category">{active.category}{active.location ? ` / ${active.location}` : ''}</p></div>{active.caption && <p className="photo-caption">{active.caption}</p>}</figcaption></figure>
        {filtered.length > 1 && <div className="photo-dialog-navigation"><button type="button" onClick={() => step(-1)}>← Previous photograph</button><button type="button" onClick={() => step(1)}>Next photograph →</button></div>}
      </>}
    </dialog>
  </div>
}
