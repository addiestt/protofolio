import { useEffect, useRef, useState } from 'react'

/** Decorative only. Routes and controls never wait for the wipe. */
export default function InterfaceMotion({ path }: { path: string }) {
  const previous = useRef(path)
  const [transition, setTransition] = useState({ key: 0, variant: '' })
  useEffect(() => {
    if (previous.current === path) return
    previous.current = path
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setTransition(value => ({ key: value.key + 1, variant: path.split('/')[1] || 'home' }))
  }, [path])
  return <div className="interface-motion" aria-hidden="true"><div className="entry-wipe" />{transition.key > 0 && <div key={transition.key} className={`navigation-cut navigation-cut--${transition.variant}`}><i /><i /><i /></div>}</div>
}

