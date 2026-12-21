import type { ReactNode } from 'react'
import { contactLinks, experience, experienceSections, learning, learningGoals, personalDetails, profile, projectCategories, projects, resumeDocument, scopingExperience, skillGroups } from '../content'
import type { Project, ProjectCategory } from '../content'
import { Link, useRouter } from '../lib/router'
import { contactHref, documentHref, externalHref } from '../lib/links'
import { moveListFocus } from '../lib/menuKeys'
import ProjectArtwork from './ProjectArtwork'
import PhotographyScreen from './PhotographyScreen'
import { ExperienceCaseList, ExperienceOverview, ScopingContent } from './ExperienceContent'

interface MenuItem { to: string; label: string }
const aboutMenu = [
  { to: '/about/introduction', label: 'Introduction' },
  { to: '/about/fun-facts', label: 'Fun facts' },
  { to: '/about/details', label: 'Personal details' },
]
const skillsMenu = [
  { to: '/skills', label: 'Tools & code' },
  { to: '/skills/experience', label: 'Inolabs experience' },
  { to: '/skills/scoping', label: 'Project scoping' },
  { to: '/skills/learning', label: 'Learning next' },
]
const experienceMenu = [
  { to: '/skills/experience', label: 'Overview' },
  ...experienceSections.map(section => ({ to: `/skills/experience/${section.id}`, label: section.label })),
]
export function ScreenMenu({ items, label }: { items: MenuItem[]; label: string }) {
  const { path } = useRouter()
  return <nav className="screen-menu" aria-label={label} onKeyDown={moveListFocus}>{items.map((item, index) => <Link key={item.to} to={item.to} data-menu-item className={`screen-menu-link ${path === item.to ? 'is-selected' : ''}`} aria-current={path === item.to ? 'page' : undefined}><span className="screen-menu-key" aria-hidden="true">0{index + 1}</span><span className="screen-menu-text">{item.label}</span><span aria-hidden="true">↗</span></Link>)}</nav>
}

interface FrameProps {
  section: string
  title: string
  intro?: string
  tone?: 'light' | 'blue' | 'ink'
  art?: string
  menu?: ReactNode
  parent?: { to: string; label: string }
  view?: string
  children: ReactNode
  listKeys?: boolean
}
function ScreenFrame({ section, title, intro, tone = 'light', art = 'builder-study.svg', menu, parent, view, children, listKeys }: FrameProps) {
  const { back } = useRouter()
  return <section className={`screen-shell screen-${section} tone-${tone} art-${section} ${view ? `screen-view-${view}` : ''}`} aria-labelledby="screen-title">
    <div className="screen-art" aria-hidden="true"><img src={`${import.meta.env.BASE_URL}${art}`} alt="" width="620" height="820" /></div>
    <div className="screen-wrap">
      <div className="screen-topbar"><nav className="screen-breadcrumb" aria-label="Breadcrumb"><Link to="/">Main menu</Link><span aria-hidden="true">/</span>{parent && <><Link to={parent.to}>{parent.label}</Link><span aria-hidden="true">/</span></>}<span aria-current="page">{title}</span></nav><div className="screen-controls"><button type="button" className="screen-back" onClick={back}><span aria-hidden="true">←</span> Back</button><Link to="/" className="screen-home">Home <span aria-hidden="true">↗</span></Link></div></div>
      <div className="screen-heading"><p className="eyebrow"><span className="section-number">{section.toUpperCase()}</span>{profile.name.split(' ')[0].toUpperCase()} / DEVELOPER FILE</p><h1 id="screen-title" tabIndex={-1}>{title}</h1>{intro && <p className="screen-intro">{intro}</p>}</div>
      <div className={`screen-body ${menu ? 'has-sidebar' : 'no-sidebar'}`}>{menu && <aside className="screen-sidebar">{menu}</aside>}<div className="screen-main">{children}</div></div>
      <div className="screen-footer">{(menu || listKeys) && <span><kbd>↑ ↓</kbd> Select</span>}<span><kbd>Tab</kbd> Focus</span><span><kbd>Enter</kbd> Open</span><span><kbd>Esc</kbd> Back</span><span>ORIGINAL GRAPHICS / NO GAME ASSETS</span></div>
    </div>
  </section>
}
function Panel({ kicker, title, children, className = '' }: { kicker?: string; title?: string; children: ReactNode; className?: string }) {
  return <article className={`view-panel ${className}`}>{kicker && <p className="panel-kicker">{kicker}</p>}{title && <h2 className="panel-title">{title}</h2>}{children}</article>
}
function Tags({ items }: { items: string[] }) {
  return <ul className="tags screen-tags" aria-label="Technologies and tools">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
function ContactChannels({ onlySocials = false }: { onlySocials?: boolean }) {
  const channels = contactLinks.filter(link => !onlySocials || link.kind === 'url')
  return <ul className="screen-link-list">{channels.map(link => {
    const href = contactHref(link)
    return <li key={link.label}>{href ? <a className="configured-link" href={href} {...(link.kind === 'url' ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><span>{link.label}<small>{link.value}</small></span><span aria-hidden="true">↗</span></a> : <div className="unconfigured-link"><span>{link.label}<small>{link.placeholder}</small></span><span className="placeholder-label">TO ADD</span></div>}</li>
  })}</ul>
}

function AboutScreen({ path }: { path: string }) {
  const view = path.split('/')[2]
  const title = view === 'introduction' ? 'Introduction' : view === 'fun-facts' ? 'Fun facts' : view === 'details' ? 'Personal details' : 'About me'
  return <ScreenFrame section="about" title={title} intro="A curious developer. A practical approach." menu={<ScreenMenu items={aboutMenu} label="About me views" />} parent={view ? { to: '/about', label: 'About me' } : undefined} view={view || 'overview'}>
    {!view && <Panel kicker="THE PERSON BEHIND THE CODE" title="A little context."><div className="panel-copy"><p>{profile.intro}</p><p>Choose a view to read my introduction, explore a few project-related facts, or see my personal details.</p></div><div className="fact-cards">{aboutMenu.map(item => <Link className="fact-card" key={item.to} to={item.to}><h3>{item.label} <span aria-hidden="true">↗</span></h3><p>Open this view</p></Link>)}</div></Panel>}
    {view === 'introduction' && <Panel kicker="PRACTICAL CODE / CURIOUS MIND" title="Not just code. A way to solve things."><div className="panel-copy">{profile.about.map(text => <p key={text}>{text}</p>)}</div><ul className="fact-list">{profile.principles.map(principle => <li key={principle}>{principle}</li>)}</ul><div className="action-row"><Link className="button button-primary" to="/projects">Explore my work <span aria-hidden="true">↗</span></Link></div></Panel>}
    {view === 'fun-facts' && <Panel kicker="INTERESTS / EXPLORATION" title="Outside the usual workflow."><div className="fact-cards">{personalDetails.funFacts.map(fact => <div className="fact-card" key={fact.title}><h3>{fact.title}</h3><p>{fact.text}</p>{fact.title === 'Photography' && <Link className="text-link" to="/photography">View photography →</Link>}</div>)}</div></Panel>}
    {view === 'details' && <Panel kicker="PROFILE / THE BASICS" title={profile.name}><dl className="detail-list"><dt>Role</dt><dd>{profile.role}</dd><dt>Based in</dt><dd>{profile.location}</dd><dt>Education</dt><dd>{profile.education}</dd><dt>School</dt><dd>{profile.school}</dd><dt>Practical experience</dt><dd>{experience.role} ({experience.type}) at {experience.company} – {experience.subtitle}</dd><dt>English</dt><dd>{personalDetails.english.test}: {personalDetails.english.score} (self-reported)</dd></dl><p className="panel-copy profile-note">{personalDetails.personalNote} Participation is not a completed certification.</p><div className="action-row"><Link className="button button-primary" to="/resume">View resume <span aria-hidden="true">↗</span></Link><Link className="text-link" to="/contact">Contact me →</Link></div></Panel>}
  </ScreenFrame>
}

function ResumeScreen() {
  const pdf = documentHref(resumeDocument.url)
  return <ScreenFrame section="resume" title="Resume" intro="My foundation, practical experience, and current direction." art="assets/paper-study.svg">
    <div className="action-row resume-actions"><button className="button button-primary print-button" type="button" onClick={() => window.print()}>Print / Save PDF <span aria-hidden="true">↗</span></button>{pdf ? <a className="text-link" href={pdf} target="_blank" rel="noopener noreferrer">Open resume PDF ↗</a> : <span className="placeholder-note">{resumeDocument.placeholder}</span>}</div>
    <article className="view-panel resume-sheet">
      <header className="resume-header"><p className="panel-kicker">DEVELOPER / INDONESIA</p><h2>{profile.name}</h2><p>{profile.role}</p></header>
      <section className="resume-section"><h2>Profile</h2><p>{profile.intro}</p></section>
      <section className="resume-section"><h2>Internship / PKL</h2><h3>{experience.role} · {experience.company} – {experience.subtitle}</h3><p>{experience.supportingDescription}</p><ul>{experience.summaryBullets.map(item => <li key={item}>{item}</li>)}</ul></section>
      <div className="resume-grid"><section className="resume-section"><h2>Education</h2><h3>{profile.school}</h3><p>{profile.education}</p></section><section className="resume-section"><h2>English</h2><p>{personalDetails.english.test}: {personalDetails.english.score} (self-reported).</p></section></div>
      <section className="resume-section"><h2>Selected project work</h2><ul>{projects.filter(project => project.resumeHighlight).map(project => <li key={project.id}><strong>{project.title}</strong> — {project.summary}</li>)}</ul></section>
      <section className="resume-section"><h2>Practical skills</h2>{skillGroups.map(group => <p key={group.title}><strong>{group.title}:</strong> {group.items.join(' · ')}</p>)}</section>
    </article>
  </ScreenFrame>
}

function GithubScreen() {
  const channel = contactLinks.find(link => link.label === 'GitHub')
  const github = channel ? contactHref(channel) : undefined
  return <ScreenFrame section="github" title="GitHub" intro="The code behind the work, when public links are ready." tone="blue" art="assets/code-study.svg"><Panel kicker="CODE / REPOSITORIES" title="Keep building. Keep learning."><div className="panel-copy"><p>My projects are listed in this portfolio. Public code links will appear here when I add verified repository URLs.</p></div>{github ? <div className="action-row"><a className="button button-primary" href={github} target="_blank" rel="noopener noreferrer">Open my GitHub <span aria-hidden="true">↗</span></a></div> : <p className="placeholder-note">{channel?.placeholder || '[Add GitHub URL]'} — no GitHub profile URL has been added yet.</p>}<ul className="screen-link-list">{projects.map(project => {
    const source = externalHref(project.sourceUrl)
    return <li key={project.id}>{source ? <a className="configured-link" href={source} target="_blank" rel="noopener noreferrer"><span>{project.title}<small>View repository</small></span><span aria-hidden="true">↗</span></a> : <div className="unconfigured-link"><span>{project.title}<small>Repository URL not added</small></span><span className="placeholder-label">TO ADD</span></div>}</li>
  })}</ul><div className="action-row"><Link className="text-link" to="/projects">Explore project notes →</Link></div></Panel></ScreenFrame>
}
function SocialsScreen() {
  return <ScreenFrame section="socials" title="Socials" intro="A few places to connect. Only real configured links become active." tone="blue" art="assets/connection-study.svg"><Panel kicker="CONNECTIONS / OUTSIDE THE EDITOR" title="Find me around."><ContactChannels onlySocials /><p className="placeholder-note">Profile URLs are editable in src/content.ts. Empty entries are not clickable.</p><div className="action-row"><Link className="button button-primary" to="/contact">Start a conversation <span aria-hidden="true">↗</span></Link></div></Panel></ScreenFrame>
}

function SkillsScreen({ path }: { path: string }) {
  const view = path.split('/')[2]
  const isExperience = view === 'experience'
  const selectedSection = experienceSections.find(section => path === `/skills/experience/${section.id}`)
  const title = selectedSection?.title || (isExperience ? 'Inolabs experience' : view === 'scoping' ? 'Project scoping' : view === 'learning' ? 'Learning next' : 'Skills & experience')
  const intro = selectedSection?.summary || (isExperience ? `${experience.role} · ${experience.type} · ${experience.supportingDescription}` : 'Practical skills, supported experience, and continued learning.')
  const parent = selectedSection ? { to: '/skills/experience', label: 'Inolabs experience' } : view ? { to: '/skills', label: 'Skills & experience' } : undefined
  return <ScreenFrame section="skills" title={title} intro={intro} tone={isExperience ? 'ink' : 'light'} art="assets/code-study.svg" view={selectedSection?.id || view || 'tools'} parent={parent} menu={<ScreenMenu items={isExperience ? experienceMenu : skillsMenu} label={isExperience ? 'Inolabs work areas' : 'Skills and experience views'} />}>
    {!view && <Panel kicker="PRACTICAL SKILLS" title="Tools in context."><p className="panel-copy">Grouped by the work they support, from web applications and relational data to troubleshooting and documentation.</p><div className="fact-cards">{skillGroups.map(group => <div className="fact-card" key={group.title}><p className="panel-kicker">{group.caption}</p><h3>{group.title}</h3><p>{group.description}</p><Tags items={group.items} /></div>)}</div></Panel>}
    {isExperience && !selectedSection && <Panel kicker={`${experience.role} / ${experience.type}`} title={`${experience.company} / ${experience.subtitle}`}><ExperienceOverview /></Panel>}
    {selectedSection && <Panel kicker={`${experience.company} / ${experience.role}`} title={selectedSection.label}><ExperienceCaseList section={selectedSection} /></Panel>}
    {view === 'scoping' && <Panel kicker={scopingExperience.status} title={scopingExperience.title}><ScopingContent /></Panel>}
    {view === 'learning' && <Panel kicker="CONTINUING TO LEARN" title="The next chapter."><div className="panel-copy"><p>{learning.description}</p><p>I’m also building towards these learning goals. They are separate from my professional experience.</p></div><Tags items={learningGoals} /><div className="action-row"><Link className="button button-primary" to="/projects">See the experiments <span aria-hidden="true">↗</span></Link></div></Panel>}
  </ScreenFrame>
}

type Filter = 'All' | ProjectCategory
interface ScreenProps { path: string; filter: Filter; setFilter: (filter: Filter) => void }
function ProjectListScreen({ filter, setFilter }: Omit<ScreenProps, 'path'>) {
  const filtered = projects.filter(project => filter === 'All' || project.category === filter)
  return <ScreenFrame section="projects" title="Side projects" intro="Web applications, mobile learning projects, relational data, and experimental software." tone="blue" art="assets/code-study.svg" listKeys>
    <Panel kicker="SELECT A PROJECT FILE"><div className="screen-filters" role="group" aria-label="Filter projects">{(['All', ...projectCategories] as const).map(category => <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category === 'All' ? 'All work' : category}<span>{projects.filter(project => category === 'All' || project.category === category).length}</span></button>)}</div><p className="panel-kicker" role="status">{filtered.length} project{filtered.length !== 1 ? 's' : ''} / {filter === 'All' ? 'All work' : filter}</p><ul className="project-list" onKeyDown={moveListFocus}>{filtered.map(project => <li key={project.id}><Link className="project-list-link" data-menu-item to={`/projects/${project.id}`}><span className="project-list-number" aria-hidden="true">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span><div className="project-list-art"><ProjectArtwork variant={project.artwork} /></div><div className="project-list-copy"><p className="panel-kicker">{project.label}</p><h2>{project.title}</h2><p className="project-summary">{project.summary}</p><p className="project-list-status">{project.status}</p></div><span className="project-list-arrow" aria-hidden="true">↗</span></Link></li>)}</ul><p className="panel-copy">Artwork is an original visual interpretation, not an application screenshot. Open a file for accurate project details.</p></Panel>
  </ScreenFrame>
}
function ProjectDetailScreen({ project }: { project: Project }) {
  const live = externalHref(project.url)
  const source = externalHref(project.sourceUrl)
  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  return <ScreenFrame section="projects" title={project.title} intro={project.label} tone="blue" art="assets/code-study.svg" parent={{ to: '/projects', label: 'Side projects' }} view={project.id}>
    <Panel kicker={`PROJECT FILE / ${String(index + 1).padStart(2, '0')}`}>
      <div className="project-detail-layout"><ProjectArtwork variant={project.artwork} /><div className="project-detail-copy">
        <p className="project-status">{project.status}</p>
        <h2 className="work-heading">Purpose</h2><p>{project.description}</p>
        <h3>My role</h3><p>{project.role}</p><Tags items={project.technologies} />
        {(live || source) && <div className="action-row">{live && <a className="button button-primary" href={live} target="_blank" rel="noopener noreferrer">Visit project <span aria-hidden="true">↗</span></a>}{source && <a className="text-link" href={source} target="_blank" rel="noopener noreferrer">View source ↗</a>}</div>}
      </div></div>
      <section className="project-story-section"><h2 className="work-heading">My contribution</h2><ul className="feature-list">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul></section>
      <div className="project-story-grid"><section className="project-story-section"><h2 className="work-heading">A concrete challenge</h2><p className="panel-copy">{project.challenge}</p></section><section className="project-story-section"><h2 className="work-heading">Status & outcome</h2><p className="panel-copy">{project.outcome}</p></section></div>
      <div className="action-row"><Link className="text-link" to="/projects">← Project list</Link><Link className="button button-primary" to={`/projects/${next.id}`}>Next project <span aria-hidden="true">→</span></Link></div>
    </Panel>
  </ScreenFrame>
}
function ContactScreen() {
  const email = contactLinks.find(link => link.kind === 'email' && contactHref(link))
  return <ScreenFrame section="contact" title="Let’s connect" intro="Good things start with hello." art="assets/connection-study.svg"><Panel kicker="A PROJECT / AN OPPORTUNITY / A CONVERSATION" title="Have something in mind?"><div className="panel-copy"><p>Have a project, an opportunity, or something I could help with? Let’s talk.</p></div><ContactChannels />{email ? <div className="action-row"><a className="button button-primary" href={contactHref(email)}>Say hello <span aria-hidden="true">↗</span></a></div> : <p className="placeholder-note">Contact details are being added. Edit src/content.ts to enable the email and profile links.</p>}</Panel></ScreenFrame>
}
function NotFound({ path }: { path: string }) {
  return <ScreenFrame section="not-found" title="This view isn’t here" intro="The screen URL doesn’t match an available view." art="assets/connection-study.svg"><Panel className="route-not-found" title="Let’s get you back."><p className="panel-copy">Unknown route: <code>{path}</code></p><div className="action-row"><Link className="button button-primary" to="/">Main menu <span aria-hidden="true">↗</span></Link></div></Panel></ScreenFrame>
}
export function screenTitle(path: string) {
  if (path === '/photography') return 'Photography'
  const labels: Record<string, string> = { '/': 'Developer portfolio', '/about': 'About me', '/about/introduction': 'Introduction', '/about/fun-facts': 'Fun facts', '/about/details': 'Personal details', '/resume': 'Resume', '/github': 'GitHub', '/socials': 'Socials', '/skills': 'Skills & experience', '/skills/experience': 'Inolabs experience', '/skills/learning': 'Learning next', '/projects': 'Side projects', '/contact': 'Contact' }
  if (labels[path]) return labels[path]
  const section = experienceSections.find(item => path === `/skills/experience/${item.id}`)
  if (section) return section.title
  if (path === '/skills/scoping') return 'Project scoping'
  const project = projects.find(item => path === `/projects/${item.id}`)
  return project?.title || 'View not found'
}
export function ScreenView({ path, filter, setFilter }: ScreenProps) {
  if (path === '/photography') return <PhotographyScreen />
  if (['/about', ...aboutMenu.map(item => item.to)].includes(path)) return <AboutScreen path={path} />
  if (path === '/resume') return <ResumeScreen />
  if (path === '/github') return <GithubScreen />
  if (path === '/socials') return <SocialsScreen />
  if (skillsMenu.some(item => item.to === path) || experienceSections.some(item => path === `/skills/experience/${item.id}`)) return <SkillsScreen path={path} />
  if (path === '/projects') return <ProjectListScreen filter={filter} setFilter={setFilter} />
  const project = projects.find(item => path === `/projects/${item.id}`)
  if (project) return <ProjectDetailScreen project={project} />
  if (path === '/contact') return <ContactScreen />
  return <NotFound path={path} />
}
