import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const ROUTES = [
  { name: 'Home', path: '/' },
  { name: 'Past Events', path: '/past-events' },
  { name: 'Careers Hub', path: '/careers-hub' },
  { name: 'Connections', path: '/connections' },
  { name: 'Media', path: '/media' },
  { name: '404 Not Found', path: '/not-found-404' },
]

test.describe('Automated accessibility checks (axe-core)', () => {
  for (const route of ROUTES) {
    test(`${route.name} (${route.path}) has no axe violations`, async ({
      page,
      isMobile,
    }) => {
      test.skip(
        isMobile && route.path !== '/',
        'Full multi-route axe sweep runs on desktop; mobile checks home'
      )

      await page.goto(route.path)
      await expect(page.locator('#main-content')).toBeVisible()

      // Wait for entrance fade-in transitions (e.g. /past-events) to settle
      const firstSection = page.locator('#main-content section').first()
      if ((await firstSection.count()) > 0) {
        await expect(firstSection).toHaveCSS('opacity', '1')
      }

      const results = await new AxeBuilder({ page })
        .exclude('iframe[src*="maps.google.com"]')
        .analyze()

      const summary = results.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.map((n) => n.target.join(' ')),
      }))

      expect(summary, JSON.stringify(summary, null, 2)).toEqual([])
    })
  }
})
