# Reference study and asset rights

## Primary visual reference (study only)

- Source: https://youtube.com/shorts/aSyenEUJa_I?si=ILE_Fbdn1GLRrjB7
- Title shown by YouTube: Persona 3 Reload’s UI is BEAUTIFUL
- Channel shown by YouTube: @ThatCubeGamer
- Studied through the publicly accessible YouTube player, muted. No login, paywall, game-file access, or restriction bypass was used.
- Inspected the central gameplay area at 0.5, 2, 4, 6, 8, 10, 12, 16, 20, 24, and approximately 32 seconds; inspected finer samples around 4.8–5.8 and 11.5–11.9 seconds. Browser contact sheets were used for visual comparison only.
- Observed composition: large cropped figure on one side, asymmetric cobalt field, cyan highlights, heavily slanted display text, stacked menu words, thin selection strips, tiny contextual controls, circles, and broad curved layers.
- Observed transition language: quick lateral/diagonal cuts and changes in figure/panel position. The implementation uses its own short 120–420 ms timings; these are design choices, not claims of exact game timings.
- Rights: the Short and Persona 3 Reload imagery remain copyrighted by their respective rights holders. Public visibility is not a reuse license. No video frames, game character art, screenshots, logos, game fonts, audio, or game files are shipped in this project.
- This is an independent portfolio design, not affiliated with or endorsed by the game or video creators.

## Additional repository reference (study only)

- Repository: https://github.com/MdHussain121/Persona3_themed_website
- Live demo: https://persona3-themed-website.vercel.app
- Inspected the public landing screen and About interaction, plus the actual `src/P3Menu.jsx` and `src/PageTransition.jsx` source and repository tree.
- Observations: large individually angled menu rows, a white active-selection shape with a restrained pink/red offset, Up/Down and Enter hints, full-screen artwork, and layered section-transition variants.
- Rights check: GitHub’s repository metadata returned `license: null`, and the inspected tree contained no repository license file. Public visibility does not grant permission to reuse code or its embedded game artwork/videos/fonts.
- Adaptation: independently implemented a native-anchor chapter menu and scoped keyboard behavior, custom pennant geometry, original SVG scenery, and CSS-only layered cuts. No source code, videos, character art, fonts, author biography, external profile links, or repository data from this reference are included in the portfolio.
- Truthful project descriptions, editable contact configuration, and the current visual design are retained. A lightweight hash-screen router is now implemented locally for GitHub Pages compatibility; no backend, GitHub API integration, or animation dependency is added.

## Assets used in the final site

### public/menu-environment.svg
- Source: original SVG authored for this portfolio.
- Usage: cyan/cobalt layered abstract scenery with fluid ribbons and circles behind the menu and original figure.
- Rights: contains no third-party imagery, traced game frames, downloaded video, or embedded external assets.


### public/builder-study.svg
- Source: original vector artwork created directly for this portfolio.
- Usage: abstract faceted developer figure holding a laptop in the hero; explicitly labeled as an illustration, not a portrait of Satria.
- Construction: authored geometric SVG paths, with no embedded or traced game image.
- Third-party source restrictions: none; no third-party image is incorporated. Keep the SVG editable for replacement with a real portrait or other original work.

### CSS project graphics, public/favicon.svg, public/social-card.svg, public/social-card.png
- Source: original local graphics authored for this project. The PNG is rendered from the original SVG social graphic.
- Usage: decorative concept graphics, identity mark, and sharing image. Project graphics are labeled as concept art, not application screenshots.
- No stock photos, hotlinked images, or downloaded game assets are used.

### Barlow Condensed
- Source: existing @fontsource/barlow-condensed dependency, https://fontsource.org/fonts/barlow-condensed
- Upstream: https://github.com/jpt/barlow
- Rights: SIL Open Font License 1.1; embedding and redistribution are allowed subject to its conditions.
- Local license notice: public/licenses/barlow-condensed-OFL.txt (copied from the dependency’s LICENSE).
- Usage: locally bundled headings and oversized italic display text. This is not the proprietary Persona game font.

### DM Sans
- Source: existing @fontsource/dm-sans dependency, https://fontsource.org/fonts/dm-sans
- Upstream: https://github.com/googlefonts/dm-fonts
- Rights: SIL Open Font License 1.1; embedding and redistribution are allowed subject to its conditions.
- Local license notice: public/licenses/dm-sans-OFL.txt (copied from the dependency’s LICENSE).
- Usage: locally bundled body copy and compact interface labels.

### public/photography/*.webp
- Source: the user's photographs in `D:/album`, included at the user's request as a selected local portfolio collection. No stock photography or externally downloaded photographs are used.
- Source mapping: `stone-and-light.webp` ← `DSC00016.ARW`; `quiet-details.webp` ← `DSC00046.ARW`; `garden-walk.webp` ← `DSC00117.ARW`; `a-glance-aside.webp` ← `DSC00166.ARW`; `through-the-trees.webp` ← `DSC00226.ARW`; `at-the-shore.webp` ← `DSC00248.ARW`; `last-light.webp` ← `DSC00308.ARW`; `after-sunset.webp` ← `DSC00332.ARW`.
- Processing: extract embedded 1616 × 1080 camera JPEG previews, apply container orientation, and encode fresh pixel-only WebP copies (quality 86). Vertical frames are 1080 × 1616. No full-resolution RAW development or generative image alteration is performed.
- Privacy: original EXIF/GPS/XMP metadata is not copied. Original RAW files are unchanged and are not placed in `public/`. The remaining album and temporary contact sheets are excluded from the site.
- Rights: user-supplied personal work; no broader redistribution license is inferred. These include identifiable portraits, so confirm subject permission before any public deployment. Local preview is not public deployment.

## Photography editorial references

- https://bert.photos/ — image-led editorial presentation, restrained titles, and generous spacing.
- https://benjhaisch.com/ — an immersive photographic opening and a story-first browsing experience.
- https://www.chrisburkard.com/Portfolio — quiet surroundings for large photographs.
- https://miriamdang.com/ — straightforward portfolio/category navigation.
- These references informed general visual principles, not a copied template or brand identity. No reference photographs, logos, scripts, stylesheets, or proprietary fonts were downloaded into the project. The new composition uses the user's existing photographs, bundled DM Sans, and the system Georgia serif.
- The photography screen has its own warm-white header and full-screen viewer. The developer navigation and cobalt transition overlay remain on the other screens.

## Motion implementation

- Entry: a 390 ms cyan-edged cobalt cut; decorative and pointer-transparent, not a loading gate.
- Figure: 420 ms lateral/angled entry, starting after 65 ms.
- Name: 380 ms hard text reveals, staggered by 60 ms.
- Labels: 200–260 ms staggered lateral reveals.
- Anchor navigation: three independently moving 340 ms layers, staggered by 35 ms, with a 440 ms decorative wrapper lifetime. Contact uses vertical slanted layers. Native anchors are not intercepted or delayed.
- Content: 340 ms sliding panel cuts, including newly filtered project cards.
- Project dialogs: 190 ms cut; hover/focus/press activation labels use 150–180 ms.
- Parallax: bounded pointer and scroll offsets only for fine-pointer devices; no continuous floating loop.
- Reduced motion: all entrance/cut animations and transitions disabled; decorative wipes hidden, parallax reset, and all content available statically.

## Multi-screen refinement

- The current portfolio design—not the reference site's exact screen art—remains the visual source of truth.
- The public reference was inspected from its main entry point into About, including its submenu/reveal behavior and public AboutMe source. Its direct `/about` URL returned a hosting 404, while opening About through the main menu worked. The portfolio instead uses hash routes so deep-link refreshes do not request server-side screen paths.
- No separate attached video file was available in the received message/project. The linked Short, prior frame study, and publicly accessible reference website were used; no claim is made to have inspected a missing attachment.
- All profile, employer, education, project, and learning content is supplied by the user. Hobbies and unspecified personal details are obvious editable placeholders, not invented facts.

### public/assets/connection-study.svg
- Source: original local vector illustration authored for these portfolio screens.
- Usage: decorative connections/rings for Socials and Contact; not a product screenshot or a real-person portrait.
- Third-party material: none.

### public/assets/paper-study.svg
- Source: original local vector illustration authored for these portfolio screens.
- Usage: abstract angled-paper graphic for Resume; no invented credentials or document data.
- Third-party material: none.

### public/assets/code-study.svg
- Source: original local vector illustration authored for these portfolio screens.
- Usage: abstract brackets and layered shapes for Skills, GitHub, and project views.
- Third-party material: none.

These supporting graphics are original substitutes for restricted game artwork. No third-party media was newly downloaded for the screen conversion; the existing locally bundled OFL fonts and original graphics already fit the preserved design.

