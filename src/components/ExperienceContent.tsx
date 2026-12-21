import { experience, experienceSections, scopingExperience } from '../content'
import type { ExperienceSection } from '../content'
import { Link } from '../lib/router'
import { moveListFocus } from '../lib/menuKeys'

export function ExperienceOverview() {
  return <>
    <p className="experience-subtitle">{experience.supportingDescription}</p>
    <p className="panel-copy">{experience.description}</p>
    <nav className="experience-index" aria-label="Internship work areas" onKeyDown={moveListFocus}>
      {experienceSections.map((section, index) => <Link className="experience-entry" data-menu-item key={section.id} to={`/skills/experience/${section.id}`}>
        <span className="work-index" aria-hidden="true">0{index + 1}</span>
        <span><strong className="experience-entry-title">{section.label}</strong><span className="experience-entry-summary">{section.summary}</span></span>
        <span className="work-arrow" aria-hidden="true">↗</span>
      </Link>)}
    </nav>
    <div className="action-row"><Link className="text-link" to="/resume">Read the concise resume →</Link><Link className="text-link" to="/skills/scoping">Separate proposal & scoping experience →</Link></div>
  </>
}

export function ExperienceCaseList({ section }: { section: ExperienceSection }) {
  return <div className="work-cases">{section.cases.map(item => <article className="work-case" key={item.title}>
    <h3 className="work-heading">{item.title}</h3>
    <p className="panel-copy">{item.description}</p>
    <ul className="feature-list">{item.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}</ul>
    <p className="work-status"><strong>Status:</strong> {item.status}</p>
  </article>)}</div>
}

export function ScopingContent() {
  return <>
    <p className="panel-copy">{scopingExperience.description}</p>
    <section className="project-story-section"><h3 className="work-heading">My contribution</h3><ul className="feature-list">{scopingExperience.contributions.map(item => <li key={item}>{item}</li>)}</ul></section>
    <p className="work-status"><strong>Scope:</strong> {scopingExperience.outcome}</p>
    <div className="action-row"><Link className="text-link" to="/skills/experience">Inolabs internship experience →</Link></div>
  </>
}
