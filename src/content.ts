// Edit personal details, copy, projects, and contact links here.
// Null means “not provided”. Replace null with a real URL/email before publishing.
// Never put placeholder text in a URL: empty entries render as honest setup labels.
export const profile = {
  name: 'Satria Adiguna',
  role: 'Junior Web Developer',
  location: 'Indonesia',
  education: 'Software Engineering / Rekayasa Perangkat Lunak (RPL)',
  school: 'SMKN 1 Bantul',
  quote: 'Who dares to win',
  intro: 'I work on websites, practical applications, and experimental software projects. My experience includes web development, technical troubleshooting, software testing, documentation, and communicating with clients to turn feedback into clear improvements.',
  about: [
    'My background is Software Engineering / Rekayasa Perangkat Lunak (RPL) at SMKN 1 Bantul. I work on web applications, mobile learning projects, and software experiments that address practical problems.',
    'During my PKL internship at Inolabs – Creative IT Solution, I worked as an IT Intern and Assistant Project Manager (APM). My work included technical support, software testing, documentation, WordPress maintenance, client communication, and revision coordination.',
  ],
  principles: ['Understand the problem.', 'Build something useful.', 'Check it. Learn. Improve.', 'Who dares to win'],
}

export interface ContactLink {
  label: string
  value: string | null
  placeholder: string
  kind: 'email' | 'url'
}
export const contactLinks: ContactLink[] = [
  { label: 'Email', value: null, placeholder: '[Add email address]', kind: 'email' },
  { label: 'GitHub', value: null, placeholder: '[Add GitHub URL]', kind: 'url' },
  { label: 'LinkedIn', value: null, placeholder: '[Add LinkedIn URL]', kind: 'url' },
]

export const projectCategories = ['Web', 'Mobile', 'Data', 'Experiments'] as const
export type ProjectCategory = (typeof projectCategories)[number]
export interface Project {
  id: string
  title: string
  category: ProjectCategory
  label: string
  description: string
  summary: string
  role: string
  technologies: string[]
  features: string[]
  challenge: string
  outcome: string
  artwork: 'sarpras' | 'rooms' | 'heges' | 'flutter' | 'calculator' | 'complaint' | 'database' | 'portfolio'
  status: string
  resumeHighlight?: boolean
  url: string | null
  sourceUrl: string | null
}
export const projects: Project[] = [
  {
    id: 'sarpras', title: 'Sistem Pengaduan Sarpras', category: 'Web',
    label: 'SCHOOL / UKK WEB APPLICATION',
    description: 'A web application for managing school facilities complaints, helping users submit reports and allowing staff to organise follow-up through role-based workflows and status tracking.',
    summary: 'Role-based school facilities complaints, status workflows, and photo-related functionality.',
    role: 'Worked on application features, incremental database changes, troubleshooting, and the accompanying UKK report.',
    technologies: ['CodeIgniter 4', 'PHP', 'MySQL'],
    features: ['Worked on authentication, user roles, complaint submission, and status workflows.', 'Worked on photo-related functionality and an existing database, including a completion-photo field.', 'Investigated migration and class errors, as well as PHP and Composer configuration.', 'Prepared material for the accompanying UKK project report.'],
    challenge: 'Making incremental changes to an existing database while investigating migration/class errors and local PHP and Composer configuration.',
    outcome: 'School / UKK application work covering complaint workflows, incremental photo-related database updates, and project-report preparation.',
    artwork: 'sarpras', status: 'School / UKK project', resumeHighlight: true, url: null, sourceUrl: null,
  },
  {
    id: 'rooms', title: 'UKK Peminjaman Ruang', category: 'Web',
    label: 'ROOM BOOKING / SCHEDULING',
    description: 'A room-booking application that brings bookings and regular class schedules together so room availability can be understood in one place.',
    summary: 'Bookings and recurring class schedules, with local-environment and deployment troubleshooting.',
    role: 'Worked on booking and schedule workflows, availability rules, and local and hosted configuration issues.',
    technologies: ['Laravel', 'PHP', 'MySQL'],
    features: ['Worked on room schedules, availability, and booking information.', 'Worked with recurring weekly class schedules and availability rules affected by scheduled classes.', 'Investigated local PHP-version and environment issues.', 'Worked on cPanel deployment associated with ruangpinjam.my.id.', 'Investigated configuration caching, session-storage paths, and database access errors.'],
    challenge: 'Keeping booking availability consistent with weekly class schedules while investigating differences between local PHP and the hosted environment.',
    outcome: 'Work covered scheduling and cPanel deployment investigation. Current live availability and the resolution of every deployment issue have not been verified.',
    artwork: 'rooms', status: 'School project / deployment work', resumeHighlight: true, url: null, sourceUrl: null,
  },
  {
    id: 'library', title: 'Library Database Project', category: 'Data',
    label: 'RELATIONAL DATABASE DESIGN',
    description: 'A relational database project exploring how library users, books, borrowing records, fines, and favourites connect.',
    summary: 'Tables, relationships, foreign keys, views, and the structure of borrowing and fines data.',
    role: 'Worked on relational database design and reviewed how connected library records should be represented.',
    technologies: ['MySQL', 'SQL'],
    features: ['Worked with tables, relationships, foreign keys, and views.', 'Worked with borrowing records and fines data.', 'Reviewed how favourites should connect across related tables.'],
    challenge: 'Representing favourites and borrowing-related information without losing the relationships between users, books, and other records.',
    outcome: 'A database-design project focused on data relationships. It is not presented as a completed library-management application.',
    artwork: 'database', status: 'Database-design project', resumeHighlight: true, url: null, sourceUrl: null,
  },
  {
    id: 'flutter-calculator', title: 'Flutter Calculator', category: 'Mobile',
    label: 'FLUTTER / SCHOOL PROJECT',
    description: 'A calculator application developed as a school project, supported by documentation explaining its setup and functionality.',
    summary: 'A school calculator project with application code, project organisation, and README documentation.',
    role: 'Worked on calculator application code and the documentation accompanying the school project.',
    technologies: ['Flutter', 'Dart'],
    features: ['Worked on calculator application code and project organisation.', 'Prepared README and Markdown documentation explaining setup and functionality.'],
    challenge: 'Organising the project and explaining its setup and functionality clearly in the accompanying documentation.',
    outcome: 'Calculator application code, project organisation, and README/Markdown documentation were part of the school-project work.',
    artwork: 'calculator', status: 'School project', url: null, sourceUrl: null,
  },
  {
    id: 'flutter', title: 'Flutter Task-Management Experiments', category: 'Mobile',
    label: 'MOBILE / LEARNING EXPERIMENTS',
    description: 'Small task-management applications exploring application state and local data storage.',
    summary: 'Learning experiments connecting application state with local data storage.',
    role: 'Worked on task-management experiments to explore state and local persistence in Flutter.',
    technologies: ['Flutter'],
    features: ['Explored application state through small task-management applications.', 'Worked on local-data-storage experiments.'],
    challenge: 'Understanding how application state and locally stored data connect in a mobile application.',
    outcome: 'Small learning projects focused on application state and local storage, rather than production products.',
    artwork: 'flutter', status: 'Learning experiments', url: null, sourceUrl: null,
  },
  {
    id: 'flutter-complaint', title: 'Flutter Complaint Application', category: 'Mobile',
    label: 'MOBILE / WEB API INTEGRATION',
    description: 'A mobile complaint application connected to a web backend, with work focused on getting the application and API to communicate correctly.',
    summary: 'Investigating mobile-to-API communication across device addressing, ports, and HTTP settings.',
    role: 'Worked on communication between a Flutter application and its web API, with a focus on investigating connection failures.',
    technologies: ['Flutter', 'Web API'],
    features: ['Investigated a connection problem where the API worked in a browser but not from Flutter.', 'Explored device/emulator addressing, ports, CORS, and HTTP configuration.', 'Troubleshot communication between the mobile application and backend.'],
    challenge: 'Understanding why an endpoint reachable in a browser was not reachable in the Flutter application or device environment.',
    outcome: 'API-connection investigation and configuration exploration. A successful implementation of every suggested fix is not established.',
    artwork: 'complaint', status: 'API integration / troubleshooting', url: null, sourceUrl: null,
  },
  {
    id: 'heges', title: 'Heges Lite', category: 'Experiments',
    label: 'EXPERIMENTAL DESKTOP / WEBCAM VISUALISATION',
    description: 'An experimental desktop application that turns webcam input into a live depth-based surface and provides interactive finger-tracking visual effects.',
    summary: 'Python-based depth visualisation, hand tracking, and iterative evaluation on my hardware.',
    role: 'Defined features and visual direction, ran and evaluated the application, and reviewed usability and visual output.',
    technologies: ['Python', 'Webcam input', 'Depth visualisation', 'Hand tracking'],
    features: ['Defined project features and visual direction, then ran and evaluated the application on my hardware.', 'Identified ghosting, doubled objects, missing borders, noisy surfaces, uneven lighting, and weak facial detail.', 'Reviewed mesh-rendering performance and tested finger tracking near the camera and image boundaries.', 'Refined visual effects, switching between application modes, and usability through iteration.'],
    challenge: 'Balancing responsive mesh rendering and hand interaction with noisy webcam-derived surfaces, lighting differences, and weak facial detail.',
    outcome: 'An experiment in development, with continued work on visual quality and interaction. It is not a measurement-accurate professional 3D scanner.',
    artwork: 'heges', status: 'In development', resumeHighlight: true, url: null, sourceUrl: null,
  },
  {
    id: 'portfolio', title: 'Current Persona Portfolio', category: 'Web',
    label: 'PERSONAL WEBSITE / INTERFACE STUDY',
    description: 'An interactive portfolio exploring Persona-inspired visual design, multiple screens, animated navigation, and detailed project presentations.',
    summary: 'The website you are viewing: content organisation, screen navigation, and presentation refinement.',
    role: 'Set visual direction, organised content, reviewed implementation, and specified navigation and transitions.',
    technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
    features: ['Defined the visual direction and organised portfolio content.', 'Specified multiple screens, submenus, and animated navigation.', 'Reviewed implementation and refined usability and presentation.'],
    challenge: 'Keeping the expressive visual style while making longer content, keyboard navigation, and small-screen layouts usable.',
    outcome: 'An evolving personal website. Its content and presentation remain in development.',
    artwork: 'portfolio', status: 'In development', url: null, sourceUrl: null,
  },
]
export const skillGroups = [
  { title: 'Web development', caption: 'Web applications', description: 'Building and changing practical websites and application workflows.', items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'Laravel', 'CodeIgniter 4'] },
  { title: 'Data', caption: 'Relationships & structure', description: 'Working with relational tables, SQL, and changes to existing databases.', items: ['MySQL', 'SQL fundamentals', 'Relational database work'] },
  { title: 'Mobile & experiments', caption: 'Applications & visual output', description: 'Mobile learning projects and work on Python-based webcam applications.', items: ['Flutter', 'Python-based webcam projects'] },
  { title: 'Technical support & QA', caption: 'Investigate & validate', description: 'Checking changes, reporting defects, and investigating environment and communication problems.', items: ['Issue investigation', 'API validation', 'Defect reporting', 'Local-environment troubleshooting', 'Deployment troubleshooting'] },
  { title: 'Documentation', caption: 'Guides & team records', description: 'Preparing readable instructions and organising documentation across formats and accounts.', items: ['GitBook', 'User guides', 'README files', 'Project reports', 'Meeting minutes'] },
  { title: 'Website & content work', caption: 'Maintain & publish', description: 'WordPress maintenance, article publishing, and supporting media work.', items: ['WordPress', 'Article publishing', 'Thumbnails', 'SEO-tool requirements'] },
  { title: 'Collaboration', caption: 'Feedback into next steps', description: 'Communicating changes and coordinating follow-up with clients, mentors, and colleagues.', items: ['Client feedback', 'Revision coordination', 'Technical escalation', 'Project communication'] },
  { title: 'Other tools', caption: 'Design & source control', description: 'Tools used alongside development, design coordination, and project work.', items: ['Figma', 'Git', 'GitHub'] },
]
export const experience = {
  company: 'Inolabs', subtitle: 'Creative IT Solution', role: 'IT Intern / Assistant Project Manager (APM)', type: 'Internship / PKL',
  supportingDescription: 'Technical Support, QA, Documentation & Web Projects',
  description: 'My internship combined client communication, technical support, software testing, documentation, WordPress maintenance, and content work. I contributed to existing projects and coordinated feedback with mentors and colleagues.',
  summaryBullets: [
    'Communicated client feedback, coordinated revisions, and reported technical issues to colleagues.',
    'Participated in customer-support workflows and tested API updates.',
    'Contributed to WordPress maintenance and local/server troubleshooting.',
    'Prepared meeting records and user documentation, including a completed guidebook-to-PDF conversion.',
    'Wrote and published articles and contributed thumbnails and video-content editing.',
  ],
}
export interface ExperienceCase {
  title: string
  description: string
  contributions: string[]
  status: string
}
export interface ExperienceSection {
  id: string
  title: string
  label: string
  summary: string
  cases: ExperienceCase[]
}
export const experienceSections: ExperienceSection[] = [
  {
    id: 'coordination', title: 'Client communication & coordination', label: 'Client coordination',
    summary: 'Gathering feedback, discussing changes, and keeping revisions and progress clear for clients and colleagues.',
    cases: [
      { title: 'Client feedback & revisions', description: 'Contributed to communication around website changes and redesign requirements.', contributions: ['Communicated with clients and gathered feedback.', 'Discussed requested changes, coordinated revisions, and communicated progress.', 'Reported technical issues and clarified changes with colleagues.'], status: 'Recurring coordination work' },
      { title: 'NEX / Next Sukses', description: 'Contributed to discussions about mockup alignment, website changes, and client communication.', contributions: ['Helped discuss how mockups and requested website changes should align.', 'Communicated feedback as the requested scope changed.', 'The discussed redesign later changed into placing a poster directly on the website.'], status: 'Discussion and scope coordination; not a delivered full redesign' },
    ],
  },
  {
    id: 'support-qa', title: 'Customer support & API validation', label: 'Support & QA',
    summary: 'Following up technical issues with mentors and colleagues, testing updates, and coordinating feedback.',
    cases: [
      { title: 'Next / NEX support workflow', description: 'Participated in customer support and the ticket workflow.', contributions: ['Communicated technical issues to mentors and colleagues.', 'Helped coordinate investigation and follow-up.'], status: 'Support participation and technical escalation' },
      { title: 'Bidan Vita — API validation', description: 'Tested an update involving API limits for products and services.', contributions: ['Checked the update and coordinated feedback about its behaviour.', 'Contributed testing and validation, rather than implementation of the API changes.'], status: 'Testing and feedback coordination' },
    ],
  },
  {
    id: 'websites', title: 'WordPress maintenance & troubleshooting', label: 'WordPress sites',
    summary: 'Contributing changes to existing sites and investigating configuration, URL, and migration issues.',
    cases: [
      { title: 'Bidan Vita', description: 'Worked with an existing WordPress website in a local development environment.', contributions: ['Investigated localhost configuration, production-domain settings, and URL-related problems.', 'Investigated reservation-plugin limitations while working on branch information.'], status: 'Maintenance and investigation on an existing website' },
      { title: 'Rumah / Ruang Al-Quran Syuhada', description: 'Contributed to WordPress website work and maintenance.', contributions: ['Investigated database migration from localhost to a server.', 'Worked on URL changes and checks involving navigation and CSS.'], status: 'Migration unfinished at a recorded stage; completion not confirmed' },
      { title: 'Kampilan', description: 'Contributed to website changes.', contributions: ['Worked on changes to the existing website.'], status: 'Website contribution; broader scope not specified' },
    ],
  },
  {
    id: 'documentation', title: 'User guides & meeting documentation', label: 'Documentation',
    summary: 'Preparing team records and user-facing instructions, working with GitBook spaces, and investigating exports and account transfers.',
    cases: [
      { title: 'Meeting minutes', description: 'A recurring responsibility preparing readable records from recordings and transcripts.', contributions: ['Helped prepare and tidy meeting minutes.', 'Organised discussion into team records and follow-up information.'], status: 'Recurring documentation responsibility' },
      { title: 'Gasslink guidebook', description: 'Converted the online guidebook into PDF format.', contributions: ['Worked on conversion between the online guidebook and a PDF document.'], status: 'Completed PDF deliverable' },
      { title: 'SBC Admin Guide', description: 'Worked with the documentation space and its account-transfer requirements.', contributions: ['Investigated export/import between accounts.'], status: 'Export/import investigation' },
      { title: 'SBC Member mobile', description: 'Worked with another documentation space involved in the account-transfer process.', contributions: ['Contributed to documentation account-transfer work.'], status: 'Account-transfer work; completed transfer not confirmed' },
      { title: 'Gasslink manual', description: 'Included in the documentation account-transfer work.', contributions: ['Worked with the manual as part of investigating documentation transfer.'], status: 'Account-transfer work; completed transfer not confirmed' },
      { title: 'Soca guidebook', description: 'Worked on guidebook preparation.', contributions: ['Prepared guidebook material while demo-account access was still being requested.'], status: 'In progress at the recorded stage' },
    ],
  },
  {
    id: 'content', title: 'Articles, thumbnails & media', label: 'Content & media',
    summary: 'Writing and publishing articles, preparing supporting visuals, and working to SEO-tool requirements.',
    cases: [
      { title: 'Article writing & publishing', description: 'Wrote and published Gaslink-related articles.', contributions: ['Worked on articles about AI and OTP.', 'Worked on “Cara Bijak Kelola THR.”', 'Prepared content to SEO-tool requirements.'], status: 'Writing and publishing contributions' },
      { title: 'Supporting media', description: 'Prepared visuals and contributed to content editing.', contributions: ['Created article thumbnails.', 'Contributed to video-content/detail editing.'], status: 'Content and media contributions' },
    ],
  },
]
export const scopingExperience = {
  title: 'Client requirements & project scoping',
  status: 'Proposal / scoping experience',
  description: 'Discussed a client request for a platform involving user accounts, audio-platform features, and Roblox-related functionality.',
  contributions: ['Discussed requirements, scope, and pricing.', 'Prepared a proposal around the requested functionality.'],
  outcome: 'Requirements and proposal preparation only; delivery and contract acceptance are not confirmed.',
}
export const learning = {
  description: 'I’m participating in beginner web, JavaScript, and front-end learning through Dicoding. These are learning activities, not completed certifications.',
}
export const learningGoals = ['JavaScript / TypeScript', 'APIs', 'React', 'Linux', 'Networking', 'Docker']

export interface Photograph {
  id: string
  src: string // Local path relative to public/, e.g. 'photography/your-photo.webp'.
  title: string
  alt: string // Describe what is visible, not just the photo title.
  category: string
  width?: number
  height?: number
  caption?: string
  location?: string
}
export const photography = {
  featuredId: 'last-light',
  intro: 'Portraits, quiet details, and moments by the coast.',
  statement: 'Photography is another part of my creative work, alongside software development. This is a space for the moments I choose to capture.',
  // Add only your own photographs, with permission from identifiable subjects.
  // Selected from the user's D:/album RAW files; only metadata-free web copies ship.
  photos: [
    { id: 'stone-and-light', src: 'photography/stone-and-light.webp', title: 'Stone & Light', alt: 'A woman in a brown shirt and white skirt smiling while seated on weathered stone steps.', category: 'Portraits', width: 1080, height: 1616 },
    { id: 'quiet-details', src: 'photography/quiet-details.webp', title: 'Quiet Details', alt: 'Close-up portrait of a woman looking down, with a stone wall and greenery softly blurred behind her.', category: 'Portraits', width: 1616, height: 1080 },
    { id: 'garden-walk', src: 'photography/garden-walk.webp', title: 'Garden Walk', alt: 'A woman looking over her shoulder beside a stone path, surrounded by trees and low garden plants.', category: 'Portraits', width: 1080, height: 1616 },
    { id: 'a-glance-aside', src: 'photography/a-glance-aside.webp', title: 'A Glance Aside', alt: 'A woman turning her gaze to the side, framed against softly blurred trees and stonework.', category: 'Portraits', width: 1616, height: 1080 },
    { id: 'through-the-trees', src: 'photography/through-the-trees.webp', title: 'Through the Trees', alt: 'A woman seen from behind walking between slender trees toward the sea.', category: 'Coastal', width: 1616, height: 1080 },
    { id: 'at-the-shore', src: 'photography/at-the-shore.webp', title: 'At the Shore', alt: 'A full-length portrait beside a beach, with breaking waves, a pale cloudy sky, and trees framing the scene.', category: 'Coastal', width: 1616, height: 1080 },
    { id: 'last-light', src: 'photography/last-light.webp', title: 'Last Light', alt: 'A woman lifting her hair beside the ocean under orange and purple sunset clouds.', category: 'Coastal', width: 1616, height: 1080 },
    { id: 'after-sunset', src: 'photography/after-sunset.webp', title: 'After Sunset', alt: 'Side-profile portrait of a woman against the ocean and a deep purple evening sky.', category: 'Coastal', width: 1080, height: 1616 },
  ] as Photograph[],
}

// Multi-screen navigation and new editable personal details.
// These are internal views, never external profile links.
export const screenNavigation = [
  { to: '/about', label: 'About me', description: 'Meet the person behind the code.', tilt: '-4deg', offset: '0px' },
  { to: '/resume', label: 'Resume', description: 'Education, internship experience, and practical project work.', tilt: '2deg', offset: '24px' },
  { to: '/github', label: 'GitHub', description: 'My code links, once real public URLs are added.', tilt: '-2deg', offset: '8px' },
  { to: '/socials', label: 'Socials', description: 'Find my professional and social profiles.', tilt: '1deg', offset: '30px' },
  { to: '/skills', label: 'Skills & experience', description: 'Current tools, Inolabs experience, and what I’m learning next.', tilt: '-3deg', offset: '14px' },
  { to: '/projects', label: 'Side projects', description: 'Useful web applications and experiments in progress.', tilt: '1deg', offset: '22px' },
  { to: '/photography', label: 'Photography', description: 'Beyond the code. My perspective through the lens.', tilt: '-2deg', offset: '12px' },
  { to: '/contact', label: 'Contact', description: 'Start a conversation about a project or opportunity.', tilt: '-2deg', offset: '5px' },
]
export const personalDetails = {
  funFacts: [
    { title: 'Photography', text: 'Photography is a personal interest. I enjoy it outside my software work.' },
    { title: 'Experimental visuals', text: 'With Heges Lite, I evaluate webcam-based depth visualisation, hand interaction, and the quality of the visual output.' },
    { title: 'Practical applications', text: 'My school and learning projects explore facilities complaints, room schedules, mobile applications, and relational data.' },
  ],
  english: { test: 'TOEIC Listening & Reading', score: 730, note: 'Self-reported score; no test date or certificate is listed.' },
  personalNote: 'I’m continuing beginner web, JavaScript, and front-end learning through Dicoding.',
}
export const resumeDocument = {
  // Use a real local path such as 'assets/satria-resume.pdf' or a real HTTPS URL.
  url: null as string | null,
  placeholder: '[Add resume PDF path or URL]',
}

