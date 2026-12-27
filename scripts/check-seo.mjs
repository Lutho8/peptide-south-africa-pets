import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const sitemap = read('public/sitemap.xml')
const news = read('public/news-sitemap.xml')
const feed = read('public/feed.xml')
const articlePage = read('src/pages/BlogArticlePage.tsx')
const petPages = read('src/lib/petSearchArticles.ts')
const blog = read('src/lib/blog.ts') + petPages
const app = read('src/App.tsx')
const layout = read('src/components/Layout.tsx')
const seo = read('src/components/Seo.tsx')
const vercel = JSON.parse(read('vercel.json'))
const prerender = read('scripts/prerender.mjs')
const notFound = read('public/404.html')
const robots = read('public/robots.txt')
const llms = read('public/llms.txt')

assert.match(app, /editorial-policy/)
assert.match(app, /dog-owners/)
assert.match(articlePage, /BlogPosting/)
assert.match(articlePage, /citation: article\.citations/)
assert.match(articlePage, /max-image-preview:large/)
assert.match(articlePage, /PreferredSourcesButton/)
assert.match(sitemap, /\/editorial-policy/)
assert.match(sitemap, /\/dog-owners/)
assert.doesNotMatch(sitemap, /\.html<\/loc>/)
assert.match(feed, /<rss version="2\.0"/)
assert.match(news, /google\.com\/schemas\/sitemap-news/)
assert.doesNotMatch(blog, /half the labelled dose|sold legally as a research|how to experiment responsibly/i)
assert.match(blog, /sahpra\.org\.za\/peptide-products-public-information/)
assert.doesNotMatch(layout, /rel="canonical"/)
assert.match(seo, /hrefLang="en-ZA"/)
assert.equal(vercel.rewrites.some((rule) => rule.source.includes('?!')), false)
assert.equal(vercel.cleanUrls, true)
assert.match(prerender, /data-prerender-path/)
assert.match(prerender, /extractPrerenderHead/)
assert.match(notFound, /noindex, follow/)
assert.match(robots, /User-agent: OAI-SearchBot\s+Allow: \//)
assert.match(llms, /\/dog-owners/)

// The seven pet search pages: listed everywhere, priced from the catalogue, no animal dosing.
const { petSearchArticles } = await import('../src/lib/petSearchArticles.ts')
const { RELEASE_DISCLAIMER } = await import('../src/lib/blog.ts')
assert.equal(petSearchArticles.length, 7)
assert.equal(RELEASE_DISCLAIMER, 'This content is for educational purposes only. These compounds are intended for research use. Nothing here is medical advice.')
const slugs = new Set([...sitemap.matchAll(/<loc>https:\/\/pets\.peptide-south-africa\.com([^<]*)<\/loc>/g)].map((m) => m[1]))
const linkable = new Set([...slugs, '/returns'])
for (const article of petSearchArticles) {
  const path = `/blog/${article.slug}`
  const text = JSON.stringify(article)
  assert.ok(slugs.has(path), `${path} must be in the sitemap`)
  assert.ok(llms.includes(path), `${path} must be in llms.txt`)
  assert.ok(feed.includes(path), `${path} must be in the feed`)
  assert.ok(text.includes('](/dog-owners)'), `${path} must link to the dog owner guide`)
  assert.ok(article.releaseDisclaimer, `${path} needs the release disclaimer`)
  assert.doesNotMatch(text, /\d\s?(?:mcg|µg|ml|units?)\b|\d\s?mg\/kg|sent from Cape Town/i, `${path} must not give animal dosing or a Cape Town dispatch claim`)
  for (const [, link] of text.matchAll(/\]\((\/[^)]*)\)/g)) assert.ok(linkable.has(link), `${path} links to missing page ${link}`)
  for (const [, n] of text.matchAll(/\{\{cite:(\d+)\}\}/g)) assert.ok(article.citations[n - 1], `${path} cites missing source ${n}`)
  article.citations.forEach((_, i) => assert.ok(text.includes(`{{cite:${i + 1}}}`), `${path} never uses source ${i + 1}`))
}
const price = (slug) => Number(read('src/lib/data.ts').match(new RegExp(`slug: '${slug}',[^}]*?price: (\\d+),`))[1])
const rand = (n) => `R${n.toLocaleString('en-US')}`
const [bpc, blend, delivery] = [price('bpc-157'), price('recovery-blend'), Number(read('src/lib/cart.ts').match(/DELIVERY_FEE = (\d+)/)[1])]
const rowsOf = (slug) => petSearchArticles.find((a) => a.slug === slug).sections[0].table.rows
assert.deepEqual(rowsOf('bpc-157-for-dogs-price-south-africa'), [
  ['1 vial', rand(bpc), rand(delivery), rand(bpc + delivery)],
  ['2 vials', rand(bpc * 2), 'Free', rand(bpc * 2)],
])
assert.deepEqual(rowsOf('recovery-blend-dogs-price-south-africa'), [
  ['Recovery Blend', rand(blend), rand(delivery), rand(blend + delivery)],
  ['BPC-157 alone', rand(bpc), rand(delivery), rand(bpc + delivery)],
])

console.log('SEO authority checks passed.')
