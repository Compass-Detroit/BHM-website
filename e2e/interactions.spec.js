import { expect, test } from '@playwright/test'

test.describe('Interactive UI flows', () => {
  test('switches schedule track tabs by click and keyboard, and toggles collapse', async ({
    page,
  }) => {
    await page.goto('/')

    const scheduleSection = page.locator('#schedule')
    await scheduleSection.scrollIntoViewIfNeeded()

    const buildWithAiTab = scheduleSection.getByRole('tab', {
      name: /Build with AI/i,
    })
    const leadershipTab = scheduleSection.getByRole('tab', {
      name: /Leadership/i,
    })
    const breakoutTab = scheduleSection.getByRole('tab', {
      name: /Breakout/i,
    })

    await expect(buildWithAiTab).toHaveAttribute('aria-selected', 'true')
    await expect(
      scheduleSection.getByRole('heading', { name: /Build with AI Stage/i })
    ).toBeVisible()

    await leadershipTab.click()
    await expect(leadershipTab).toHaveAttribute('aria-selected', 'true')
    await expect(
      scheduleSection.getByRole('heading', { name: /Leadership Stage/i })
    ).toBeVisible()

    await leadershipTab.focus()
    await page.keyboard.press('ArrowRight')
    await expect(breakoutTab).toHaveAttribute('aria-selected', 'true')
    await expect(
      scheduleSection.getByRole('heading', { name: /Breakout Sessions/i })
    ).toBeVisible()

    const toggleButton = scheduleSection.getByRole('button', {
      name: /Collapse 2026 Sessions/i,
    })
    await toggleButton.click()
    await expect(page.locator('#sessions-tabpanel')).toHaveAttribute(
      'aria-hidden',
      'true'
    )

    await scheduleSection
      .getByRole('button', { name: /Expand 2026 Sessions/i })
      .click()
    await expect(page.locator('#sessions-tabpanel')).toHaveAttribute(
      'aria-hidden',
      'false'
    )
  })

  test('opens speaker modal, navigates between speakers, and closes via Escape', async ({
    page,
  }) => {
    await page.goto('/')

    const speakersSection = page.locator('#speakers')
    await speakersSection.scrollIntoViewIfNeeded()

    const firstViewButton = speakersSection
      .getByRole('button', { name: /^View details for /i })
      .first()
    await firstViewButton.click()

    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()

    const firstSpeakerName = await dialog
      .getByRole('heading', { level: 2 })
      .textContent()
    await expect(dialog.getByText(/^1 of \d+$/)).toBeVisible()

    await dialog.getByRole('button', { name: /Next speaker/i }).click()
    await expect(dialog.getByText(/^2 of \d+$/)).toBeVisible()
    await expect(dialog.getByRole('heading', { level: 2 })).not.toHaveText(
      firstSpeakerName ?? ''
    )

    await page.keyboard.press('ArrowLeft')
    await expect(dialog.getByText(/^1 of \d+$/)).toBeVisible()
    await expect(dialog.getByRole('heading', { level: 2 })).toHaveText(
      firstSpeakerName ?? ''
    )

    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
  })

  test('navigates to Past Events via responsive navbar', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/')

    const nav = page.getByRole('navigation', { name: 'Main navigation' })

    if (isMobile) {
      const menuButton = page.locator('#mobile-menu-button')
      await expect(menuButton).toBeVisible()
      await menuButton.click()
      await expect(menuButton).toHaveAttribute('aria-expanded', 'true')

      const mobileNav = page.locator('#mobile-navigation')
      await expect(mobileNav).toBeVisible()
      await mobileNav.getByRole('link', { name: 'Past Events' }).click()
      await expect(page).toHaveURL(/\/past-events$/)
      await expect(mobileNav).toHaveCount(0)
    } else {
      await nav.getByRole('menuitem', { name: 'Past Events' }).click()
      await expect(page).toHaveURL(/\/past-events$/)
    }

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Compass Detroit Past Events/i,
      })
    ).toBeVisible()
  })

  test('exposes keyboard-accessible skip link to main content', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Keyboard Tab skip-link check runs on desktop')

    await page.goto('/')
    await page.keyboard.press('Tab')

    const skipLink = page.getByRole('link', { name: 'Skip to main content' })
    await expect(skipLink).toBeFocused()
    await expect(skipLink).toHaveAttribute('href', '#main-content')
  })

  test('positions every section skip link within its own section so focusing it stays on that section', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Keyboard Tab skip-link check runs on desktop')

    await page.goto('/')

    const mispositioned = await page.evaluate(() => {
      const results = []
      const skipLinks = document.querySelectorAll(
        'main .skip-link, footer .skip-link'
      )
      for (const link of skipLinks) {
        const section = link.closest('section, footer')
        const offsetParent = link.offsetParent
        const insideSection = Boolean(
          section &&
          offsetParent &&
          (offsetParent === section || section.contains(offsetParent))
        )
        if (!insideSection) {
          results.push({
            text: link.textContent.trim(),
            sectionId: section?.id || null,
            offsetParentTag: offsetParent?.tagName || null,
          })
        }
      }
      return results
    })

    expect(mispositioned).toEqual([])
  })
})
