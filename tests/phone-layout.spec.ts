import { test, expect } from '@playwright/test'
import { BLOG_ARTICLES } from '../src/lib/blog'

const PAGES = [
  '/', '/blog', '/science', '/verify', '/dog-owners', '/quiz',
  '/product/bpc-157', '/product/mobility-collagen',
  ...BLOG_ARTICLES.map((article) => `/blog/${article.slug}`),
]

for (const width of [320, 390]) {
  test(`no page scrolls sideways at ${width}px`, async ({ page }) => {
    test.setTimeout(90_000)
    await page.route('**/rest/v1/**', (route) => route.abort())
    await page.setViewportSize({ width, height: 844 })
    const wide: string[] = []
    for (const path of PAGES) {
      await page.goto(path)
      await expect(page.locator('h1').first()).toBeVisible()
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      if (extra > 0) wide.push(`${path} +${extra}px`)
    }
    expect(wide).toEqual([])
  })
}
