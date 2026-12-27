import { test, expect, type Page } from '@playwright/test'

const ARTICLE = '/blog/bpc-157-for-dogs-price-south-africa'
const SOURCE = { source_page: ARTICLE, source_idea: 'PSA042' }

/** Captures lifecycle events instead of sending them to the live database. */
async function captureEvents(page: Page) {
  const events: { event: string; props: Record<string, unknown> }[] = []
  await page.route('**/rest/v1/psa_pets_lifecycle_events*', async (route) => {
    if (route.request().method() === 'POST') events.push(route.request().postDataJSON())
    await route.fulfill({ status: 201, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: '' })
  })
  return events
}

async function showInstructions(page: Page) {
  await page.evaluate(() => sessionStorage.setItem('peptides4pets-eft-instructions', JSON.stringify({
    orderId: '00000000-0000-4000-8000-000000000000',
    amount: 984,
    paymentReference: 'TEST',
    bank: { account_name: 'Test', bank: 'Test', account_number: '0', branch_code: '0', reference: 'TEST' },
  })))
  await page.goto('/checkout/eft-instructions')
}

test('an order carries the article the visitor opened, once analytics is accepted', async ({ page }) => {
  const events = await captureEvents(page)
  await page.goto(ARTICLE)
  await page.getByRole('button', { name: 'Accept', exact: true }).click()
  await expect.poll(() => events.filter((e) => e.event === 'pets_evidence_opened').map((e) => e.props)).toEqual([SOURCE])

  await showInstructions(page)
  await expect.poll(() => events.find((e) => e.event === 'pets_eft_instructions_shown')?.props).toMatchObject(SOURCE)
})

test('nothing is recorded or stored when analytics is declined', async ({ page }) => {
  const events = await captureEvents(page)
  await page.goto(ARTICLE)
  await page.getByRole('button', { name: 'Decline', exact: true }).click()
  await showInstructions(page)
  await expect.poll(() => events.find((e) => e.event === 'pets_eft_instructions_shown')).toBeTruthy()
  expect(events.some((e) => e.event === 'pets_evidence_opened')).toBe(false)
  expect(events.find((e) => e.event === 'pets_eft_instructions_shown')!.props).not.toHaveProperty('source_page')
  expect(await page.evaluate(() => localStorage.getItem('psa_pets_article_source'))).toBeNull()
})

test('an article opened more than 30 days ago is not counted', async ({ page }) => {
  const events = await captureEvents(page)
  await page.goto('/verify')
  await page.evaluate((source) => {
    localStorage.setItem('psa-cookie-consent', 'accepted')
    localStorage.setItem('psa_pets_article_source', JSON.stringify({ ...source, at: Date.now() - 31 * 86_400_000 }))
  }, SOURCE)
  await showInstructions(page)
  await expect.poll(() => events.find((e) => e.event === 'pets_eft_instructions_shown')).toBeTruthy()
  expect(events.find((e) => e.event === 'pets_eft_instructions_shown')!.props).not.toHaveProperty('source_page')
})
