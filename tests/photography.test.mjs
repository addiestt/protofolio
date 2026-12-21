import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { readFileSync } from 'node:fs'

// The router reads this browser capability when its module loads.
globalThis.window = { matchMedia: () => ({ matches: false }) }
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' })
try {
  const content = await server.ssrLoadModule('/src/content.ts')
  const screens = await server.ssrLoadModule('/src/components/Screens.tsx')
  await test('photography has its own named screen and main-menu destination', () => {
    assert.equal(screens.screenTitle('/photography'), 'Photography')
    assert.ok(content.screenNavigation.some(item => item.to === '/photography' && item.label === 'Photography'))
  })
  await test('the live collection contains a small selection of local web images', () => {
    const photos = content.photography.photos
    assert.ok(photos.length > 0 && photos.length <= 12, 'Include a curated selection, not the entire album')
    assert.equal(new Set(photos.map(photo => photo.id)).size, photos.length)
    assert.equal(new Set(photos.map(photo => photo.src)).size, photos.length)
    for (const photo of photos) {
      assert.match(photo.src, /^photography\/[a-z0-9-]+\.webp$/)
      assert.ok(photo.title && photo.alt && photo.category)
      const file = readFileSync(new URL(`../public/${photo.src}`, import.meta.url))
      assert.equal(file.toString('ascii', 0, 4), 'RIFF')
      assert.equal(file.toString('ascii', 8, 12), 'WEBP')
      assert.ok(file.length < 500_000, 'Keep each web copy below 500 KB')
    }
  })
  await test('a featured photograph introduces the collection without replacing its gallery entry', async () => {
    const { default: PhotographyGallery } = await server.ssrLoadModule('/src/components/PhotographyGallery.tsx')
    const markup = renderToStaticMarkup(createElement(PhotographyGallery, {
      photos: content.photography.photos,
      featuredId: 'last-light',
      intro: content.photography.intro,
    }))
    assert.match(markup, /aria-label="Open featured photograph: Last Light"/)
    assert.match(markup, /id="screen-title"/)
    assert.match(markup, /aria-label="Explore collection"/)
    assert.match(markup.replace(/<[^>]*>/g, ''), /Selected photographs/)
    assert.ok(markup.indexOf('class="photo-cover"') >= 0, 'Open with a full-bleed photograph')
    assert.ok(markup.indexOf('class="photo-cover"') < markup.indexOf('id="screen-title"'), 'The photograph leads, not the headline')
    assert.doesNotMatch(markup, /Life,|A DIFFERENT SIDE OF ME|IN FOCUS/)
    assert.equal((markup.match(/class="photo-card"/g) || []).length, content.photography.photos.length)
    assert.match(markup, /fetchPriority="high"/)
  })
  await test('the photography route uses an image-first exhibition layout with one accessible page title', async () => {
    const { RouterProvider } = await server.ssrLoadModule('/src/lib/router.tsx')
    const markup = renderToStaticMarkup(createElement(RouterProvider, null,
      createElement(screens.ScreenView, { path: '/photography', filter: 'All', setFilter: () => {} })))
    assert.match(markup, /class="photo-screen"/)
    assert.match(markup, /class="photo-header"/)
    assert.match(markup, /aria-label="Photography navigation"/)
    assert.doesNotMatch(markup, /photo-page-topline/)
    assert.equal((markup.match(/<h1\b/g) || []).length, 1)
    assert.match(markup, /aria-label="Open featured photograph: Last Light"/)
    assert.doesNotMatch(markup, /class="view-panel/)
    assert.doesNotMatch(markup, /paper-study.svg/)
    assert.match(markup, /href="#\/contact"/)
  })
  await test('an unconfigured gallery honestly shows that photographs are not yet added', async () => {
    assert.ok(Array.isArray(content.photography?.photos), 'Photography needs an editable photo collection')
    const { default: PhotographyGallery } = await server.ssrLoadModule('/src/components/PhotographyGallery.tsx')
    const markup = renderToStaticMarkup(createElement(PhotographyGallery, { photos: [] }))
    assert.match(markup, /Photographs coming soon/)
    assert.doesNotMatch(markup, /<img/)
  })
  await test('configured photographs render descriptive images, category filters, and viewer controls', async () => {
    const { default: PhotographyGallery } = await server.ssrLoadModule('/src/components/PhotographyGallery.tsx')
    const photos = [
      { id: 'test-one', src: 'photography/test-one.webp', title: 'Test frame one', alt: 'First test image description', category: 'Test category', caption: 'Test caption', width: 1080, height: 1616 },
      { id: 'test-two', src: 'photography/test-two.webp', title: 'Test frame two', alt: 'Second test image description', category: 'Another category' },
    ]
    const markup = renderToStaticMarkup(createElement(PhotographyGallery, { photos }))
    assert.match(markup, /alt="First test image description"/)
    assert.match(markup, /width="1080" height="1616"/)
    assert.match(markup, /aspect-ratio:1080 \/ 1616/)
    assert.ok(markup.includes(`src="${server.config.base}${photos[0].src}"`))
    assert.match(markup, /aria-label="Filter photographs"/)
    assert.match(markup, /Test category/)
    assert.match(markup, /aria-label="Open Test frame one"/)
    assert.match(markup, /<dialog/)
    assert.doesNotMatch(markup, /Photographs coming soon/)
  })
} finally {
  await server.close()
}
