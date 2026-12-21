# Satria Adiguna — multi-screen developer portfolio

A Vite + React + TypeScript portfolio with the existing cyan/cobalt visual identity preserved: bold italic display type, angled panels, the original developer illustration, and the menu-first Home composition. Distinct hash-routed screens replace the long anchor-scrolling page.

## Run

Use Node.js 22 LTS and npm. Install the lockfile-pinned dependencies from the
repository root; no backend, database or environment secrets are required.

    npm ci
    npm run dev

Open the URL printed by Vite.

    npm run check
    npm run build
    npm run preview

`check` runs TypeScript. `build` checks TypeScript and creates `dist/`. `preview` serves the production build. Run photography regression tests with `node --test tests/photography.test.mjs`; they use Node's built-in test runner and the existing Vite dependencies.

## Screens and routes

Internal links use `#/...`, not document-section anchors:

- `#/` — Home / main menu, retaining the original hero design.
- `#/about` — About submenu.
- `#/about/introduction` — introduction and practical approach.
- `#/about/fun-facts` — photography interest and practical project interests.
- `#/about/details` — supplied personal and education details.
- `#/resume` — resume view with working browser Print / Save PDF.
- `#/github` — GitHub profile and source links, only when real URLs are configured.
- `#/socials` — configured social profiles or clearly marked placeholders.
- `#/skills` — current tools and workflows.
- `#/skills/experience` — Inolabs internship experience.
- `#/skills/experience/coordination` — client feedback and NEX scope discussions.
- `#/skills/experience/support-qa` — support workflow and API validation.
- `#/skills/experience/websites` — contributions to existing WordPress sites.
- `#/skills/experience/documentation` — meeting minutes and individually qualified guide/documentation work.
- `#/skills/experience/content` — articles, thumbnails, and media contributions.
- `#/skills/scoping` — separate client requirements/proposal experience; not a delivered platform.
- `#/skills/learning` — Dicoding participation and future learning goals, separate from professional experience.
- `#/projects` — filterable project list.
- `#/projects/<project-id>` — individual project details; IDs are in `src/content.ts`.
- `#/photography` — personal photography collection, category filters, and a full-size image viewer.
- `#/contact` — email/profile contact options, with no fake message form.

Only the selected screen is rendered; this is not one concatenated portfolio page. Content panels expand to show their full contents and use one normal page scrollbar, rather than a second scrollbar inside the white panel. Desktop submenus remain sticky when there is enough viewport height. Home's menu, introduction, and footer participate in layout, so the footer cannot cover Contact on short laptop screens.

## Navigation

- Native-style route links work with mouse, touch, Tab, and Enter.
- Up/Down and Home/End move focus only within the focused menu or project list.
- Back and Home controls are visible on content screens.
- Escape returns to the previous in-app browser entry. On a direct deep link with no in-app history, the Back control/Escape uses its parent screen instead of leaving the site.
- Browser Back and Forward preserve route history. Project category selection is retained while opening and returning from project detail views.
- Screen changes use a short exit, layered diagonal or vertical cuts, staggered panel entries, and per-view decorative artwork placement. Reduced motion disables wipes, parallax, and animated delays.
- The skip link focuses the main screen without changing the route.
- The mobile dropdown locks background scrolling while open and closes when keyboard focus leaves the header, so focused page controls are not hidden behind it.

## Edit personal content and links

`src/content.ts` remains the single content/configuration file:

- `profile`: identity, education, introduction, background, and the Home quote.
- `projects`: overview summaries, purpose, role, contribution bullets (`features`), technologies, challenges, outcomes, status, optional resume highlights, `url`, and `sourceUrl`. Categories are Web, Mobile, Data, and Experiments. The existing `/projects/flutter` route now presents task-management experiments; calculator and complaint applications have separate entries.
- `skillGroups`, `experience`, `experienceSections`: practical skills, the IT Intern / Assistant Project Manager (APM) titles with Internship / PKL status, concise resume bullets, and detailed internship work areas.
- `scopingExperience`: proposal work kept separate from the internship; no quoted price appears in public copy.
- `learning`, `learningGoals`: participation/enrolment and future learning goals, not completed certifications or professional achievements.
- `contactLinks`: replace null values with a real email address, GitHub URL, and LinkedIn URL.
- `personalDetails`: photography, practical interests, and the self-reported TOEIC Listening & Reading score of 730. No certificate or test date is implied.
- `resumeDocument.url`: optional real local PDF path or HTTPS URL. Until provided, `[Add resume PDF path or URL]` is shown, not a fake download button. Print / Save PDF uses the browser and does not need a separate PDF file.
- `screenNavigation`: labels/descriptions for the Home screen's internal route menu.
- `photography`: introduction, creative statement, and `photos`. Eight photographs selected from the user's `D:/album` are included as local WebP copies; no stock images are presented as personal work. Originals and the rest of the album are not included.

### Add photographs

Place web-optimised copies of your photographs in `public/photography/`, then add records to `photography.photos` in `src/content.ts`. Each photograph needs a unique `id`, `src` (for example `photography/your-photo.webp`, without a leading slash), `title`, descriptive `alt` text, and `category`. Supply the image's `width` and `height` to preserve its full composition in the editorial gallery and reserve space before it loads; without these, thumbnails default to 4:3. Optional `caption` and `location` appear in the viewer. Categories are generated from your actual collection. Use only local image paths relative to `public/`.

The gallery supports mouse/touch, Tab/Enter, previous/next buttons, Left/Right arrow keys, and Escape to close. Closing the viewer returns focus to the opened photo without navigating away. Missing image files show an unavailable state instead of a broken image. Test images used during development are not part of the collection or production build.

The photography page uses a warm-white editorial layout: its own minimal navigation, a full-bleed opening photograph, serif headings, an asymmetric two-column gallery, and a full-screen native image viewer. On phones, the gallery becomes a single-column sequence with varied image widths. The cover uses a responsive crop; the gallery and viewer preserve the supplied image proportions. Change `photography.featuredId` to feature another photograph; an unknown ID falls back to the first photo. The featured frame stays in the collection, and opening it resets category filtering so it can always be viewed. The cover's Selected work button scrolls to the gallery and moves keyboard focus without changing the hash route. Motion respects the reduced-motion preference. The developer navigation and decorative transition overlay are omitted only on the photography screen; other portfolio screens retain their existing design.

Publish only images you own and have permission to share. Strip GPS/EXIF metadata from the web copies if location privacy matters; the site does not remove it automatically. Keep private originals outside `public/`, because every file there is copied into the public build.

The current eight web copies were made from the embedded camera JPEG previews in the Sony ARW originals, with orientation preserved and metadata removed. They are 1616 × 1080 or 1080 × 1616, not full-resolution RAW developments. The local site does not expose the album directory or track future additions automatically. Source mappings are documented in `ASSET-SOURCES.md`. Confirm the portrait subject's permission before publishing publicly.

No GitHub account, external social profile, dates, awards, metrics, or employers are inferred from the reference repository. Missing source/demo URLs stay inactive.

`content-review.md` is an internal editorial checklist for uncertain claims and publication permissions. It is ignored by Git, is not imported by the application, and is not part of the `dist/` deployment. Confirm employer/client permission before publicly deploying named internship contributions. Share only the approved high-level descriptions, not internal screenshots, repositories, documentation contents, or client data.

## Files

- `src/App.tsx`: route-aware header, screen lifecycle, focus management, metadata, and back controls.
- `src/lib/router.tsx`: lightweight hash routing with browser history and GitHub Pages-safe deep links; no router dependency.
- `src/lib/links.ts`, `src/lib/menuKeys.ts`: safe configured links and scoped keyboard navigation.
- `src/components/Hero.tsx`, `HeroMenu.tsx`: preserved Home design adapted to screen navigation.
- `src/components/Screens.tsx`: reusable screen frame, submenus, content panels, resume, project list/details, and missing-route handling.
- `src/components/ExperienceContent.tsx`: concise work-area index, detailed contribution records, and separate proposal/scoping content.
- `src/components/ProjectArtwork.tsx`: preserved original project concept graphics.
- `src/components/PhotographyScreen.tsx`, `PhotographyGallery.tsx`, `src/photography.css`: the photography exhibition, gallery filters, and native modal viewer.
- `src/components/InterfaceMotion.tsx`: route-triggered decorative transition layers, including browser Back/Forward changes.
- `src/styles.css`, `src/menu-screen.css`: preserved visual system and original Home styling.
- `src/screens.css`, `src/navigation.css`: content-sized screen layouts, the flow-based Home composition, responsive refinements, and routing-specific adaptations.
- `public/builder-study.svg`, `public/menu-environment.svg`, `public/assets/`: original local graphics, not game assets or a fake portrait.
- `public/licenses/`: font redistribution notices.
- `ASSET-SOURCES.md`: reference study and asset provenance/rights.

## Repository hygiene

Keep the repository private unless publication is explicitly approved. Git
excludes actual `.env` files, dependencies, `dist/`, TypeScript build metadata,
editor files, the personal `prompt.md` brief and `content-review.md`. These local
notes are not runtime dependencies. Bundled files under `public/` and content in
`src/content.ts` are application assets and will be included in a static build;
review personal details, photograph permissions and asset credits before sharing.

## Optional static deployment

Run `npm run build` and publish the contents of `dist/` through your preferred static-host/Pages deployment workflow. Keep Vite's relative `base: './'`.

Use links shaped like `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/#/about/introduction`. Everything after `#` stays in the browser, so refreshing a content screen requests the deployed index rather than a nonexistent server route. No backend, server rewrite, 404 workaround, database, or login is needed.

After deploying, set `og:image` in `index.html` to the absolute URL of the included `social-card.png` on your real domain. The document title and description update for each view in the browser.

