import { photography, profile } from '../content'
import { Link } from '../lib/router'
import PhotographyGallery from './PhotographyGallery'

export default function PhotographyScreen() {
  return <section className="photo-screen" aria-labelledby="screen-title">
    <header className="photo-header">
      <Link to="/" className="photo-name" aria-label={`${profile.name}, back to the developer portfolio`}><span>{profile.name}</span><span>Photography</span></Link>
      <nav className="photo-nav" aria-label="Photography navigation"><Link to="/photography" aria-current="page">Work</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link><Link to="/" className="photo-nav-portfolio">Portfolio <span aria-hidden="true">↗</span></Link></nav>
    </header>
    <PhotographyGallery photos={photography.photos} featuredId={photography.featuredId} intro={photography.intro} />
    <footer className="photo-page-footer">
      <div><p className="photo-eyebrow">BEHIND THE CAMERA</p><p className="photo-footer-name">{profile.name}</p><p className="photo-footer-statement">{photography.statement}</p><Link className="photo-about" to="/about">A little about me <span aria-hidden="true">↗</span></Link></div>
      <Link to="/contact" className="photo-contact">Get in touch <span aria-hidden="true">↗</span></Link>
      <div className="photo-footer-bottom"><span>All photographs by {profile.name}</span><Link to="/">Back to the developer portfolio <span aria-hidden="true">↗</span></Link></div>
    </footer>
  </section>
}
