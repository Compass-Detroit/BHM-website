import { expect, test } from '@playwright/test'

function trackPageErrors(page) {
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  return errors
}

test.describe('Routes and page rendering', () => {
  test('renders the 2027 home page and core summit sections', async ({
    page,
  }) => {
    const pageErrors = trackPageErrors(page)
    await page.goto('/')

    await expect(
      page.getByRole('heading', { level: 1, name: /Compass Detroit 2027/i })
    ).toBeAttached()
    await expect(
      page.getByText('Saturday, February 27, 2027').first()
    ).toBeVisible()
    await expect(
      page.getByText('Hollywood Casino Hotel at Greektown').first()
    ).toBeVisible()

    for (const sectionId of [
      'location',
      'schedule',
      'speakers',
      'jobboard',
      'partners',
      'leadership',
    ]) {
      await expect(page.locator(`#${sectionId}`)).toBeAttached()
    }

    expect(pageErrors).toEqual([])
  })

  test('renders past events page directly and redirects /previous-events', async ({
    page,
  }) => {
    const pageErrors = trackPageErrors(page)

    await page.goto('/previous-events')
    await expect(page).toHaveURL(/\/past-events$/)
    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Compass Detroit Past Events/i,
      })
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { name: /Michigan DevFest/i })
    ).toBeVisible()

    expect(pageErrors).toEqual([])
  })

  for (const route of [
    { path: '/careers-hub', heading: /Careers Hub/i },
    { path: '/connections', heading: /Connections/i },
    { path: '/media', heading: /Media/i },
  ]) {
    test(`renders ${route.path} without runtime errors`, async ({ page }) => {
      const pageErrors = trackPageErrors(page)
      await page.goto(route.path)

      await expect(page.locator('#main-content')).toBeVisible()
      await expect(
        page.getByRole('heading', { level: 1, name: route.heading })
      ).toBeAttached()

      expect(pageErrors).toEqual([])
    })
  }

  test('renders 404 Yoda page with quote cycling and return-home link', async ({
    page,
  }) => {
    const pageErrors = trackPageErrors(page)
    await page.goto('/this-page-does-not-exist')

    await expect(
      page.getByRole('heading', { level: 1, name: '404' })
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { level: 2, name: /Page Not Found/i })
    ).toBeVisible()

    const quoteLocator = page.locator('p.font-asimovian')
    const initialQuote = await quoteLocator.textContent()

    await page.getByRole('button', { name: /Another quote/i }).click()
    await expect(quoteLocator).not.toHaveText(initialQuote ?? '')

    await page.getByRole('link', { name: /Return to Home/i }).click()
    await expect(page).toHaveURL(/\/$/)

    expect(pageErrors).toEqual([])
  })
})
