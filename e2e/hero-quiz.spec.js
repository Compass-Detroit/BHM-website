import { readFileSync } from 'node:fs'
import path from 'node:path'
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

// Parse question -> pioneer name map from dataset without Vite asset imports
function loadAnswerKey() {
  const source = readFileSync(path.resolve('src/data/pioneersQuiz.js'), 'utf8')
  const map = new Map()
  const blockRegex =
    /name:\s*'([^']+)'[\s\S]*?question:\s*(?:'([^']+)'|"([^"]+)")/g
  for (const match of source.matchAll(blockRegex)) {
    const name = match[1]
    const question = (match[2] || match[3]).replace(/\s+/g, ' ').trim()
    map.set(question, name)
  }
  return map
}

const ANSWER_KEY = loadAnswerKey()

async function getCurrentCorrectName(dialog) {
  const questionText = (await dialog.locator('h3').first().textContent())
    .replace(/\s+/g, ' ')
    .trim()
  const name = ANSWER_KEY.get(questionText)
  if (!name) {
    throw new Error(`Could not find answer for question: ${questionText}`)
  }
  return name
}

function getChoiceButtons(dialog) {
  return dialog.locator('div.grid.grid-cols-1 button')
}

async function runAxeOnDialog(page) {
  const results = await new AxeBuilder({ page })
    .include('[role="dialog"]')
    .analyze()
  const summary = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.map((n) => n.target.join(' ')),
  }))
  expect(summary, JSON.stringify(summary, null, 2)).toEqual([])
}

test.describe('Hero Pioneers of Tech quiz modal', () => {
  test('opens from hero trigger, traps focus, and closes via Escape with focus restoration', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/')

    const trigger = page.getByRole('button', {
      name: /Who Built the Tech\? Play the Quiz/i,
    })
    await expect(trigger).toBeVisible()
    await trigger.click()

    const dialog = page.getByRole('dialog', { name: /Pioneers of Tech/i })
    await expect(dialog).toBeVisible()
    await expect(dialog.getByText('Question 1 of 5')).toBeVisible()
    await expect(dialog.getByText('Mystery Pioneer')).toBeVisible()
    await expect(getChoiceButtons(dialog)).toHaveCount(4)

    if (!isMobile) {
      // Shift+Tab from first focusable element wraps inside modal instead of escaping
      await page.keyboard.press('Shift+Tab')
      const focusInsideDialog = await dialog.evaluate((el) =>
        el.contains(document.activeElement)
      )
      expect(focusInsideDialog).toBe(true)
    }

    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
    await expect(trigger).toBeFocused()
    const bodyOverflow = await page.evaluate(() => document.body.style.overflow)
    expect(bodyOverflow).not.toBe('hidden')
  })

  test('runs 2-attempt hint loop, reveals portrait on miss and hit, and completes round', async ({
    page,
  }) => {
    await page.goto('/')
    const trigger = page.getByRole('button', {
      name: /Who Built the Tech\? Play the Quiz/i,
    })
    await trigger.click()

    const dialog = page.getByRole('dialog', { name: /Pioneers of Tech/i })
    await expect(dialog).toBeVisible()

    // Q1: 1st wrong guess -> hint + disabled wrong option; 2nd wrong guess -> reveal miss
    const q1Correct = await getCurrentCorrectName(dialog)
    const q1Buttons = getChoiceButtons(dialog)
    const wrongIndices = []
    for (let i = 0; i < 4; i++) {
      const text = await q1Buttons.nth(i).textContent()
      if (!text.includes(q1Correct)) wrongIndices.push(i)
    }

    await q1Buttons.nth(wrongIndices[0]).click()
    await expect(q1Buttons.nth(wrongIndices[0])).toBeDisabled()
    await expect(dialog.getByText(/Not quite—here's a hint!/i)).toBeVisible()
    await expect(
      dialog.getByRole('button', { name: /Next Question/i })
    ).toBeVisible()

    // 2nd wrong guess reveals the pioneer photo and reinforcement
    await q1Buttons.nth(wrongIndices[1]).click()
    await expect(dialog.getByText(`It's ${q1Correct}`)).toBeVisible()
    await expect(dialog.getByText(/Photo:/i)).toBeVisible()
    await expect(dialog.getByText('Score: 0/5')).toBeVisible()

    await dialog.getByRole('button', { name: /Next Question/i }).click()
    await expect(dialog.getByText('Question 2 of 5')).toBeVisible()

    // Q2-Q5: Answer correctly to unlock celebration (4/5)
    for (let q = 2; q <= 5; q++) {
      const correctName = await getCurrentCorrectName(dialog)
      await dialog
        .getByRole('button', { name: new RegExp(correctName) })
        .click()
      await expect(dialog.getByText(`Spot on! ${correctName}`)).toBeVisible()
      await expect(dialog.getByText(/Photo:/i)).toBeVisible()

      const advanceLabel = q === 5 ? /See Results/i : /Next Question/i
      await dialog.getByRole('button', { name: advanceLabel }).click()
    }

    await expect(
      dialog.getByRole('heading', { name: /Celebration unlocked!/i })
    ).toBeVisible()
    await expect(dialog.getByText(/4 of 5 Black tech pioneers/i)).toBeVisible()
    await expect(dialog.locator('img')).toHaveCount(5)

    // Play Again starts a fresh round at Question 1 of 5
    await dialog.getByRole('button', { name: /Play Again/i }).click()
    await expect(dialog.getByText('Question 1 of 5')).toBeVisible()
    await expect(dialog.getByText('Score: 0/5')).toBeVisible()

    // Close via X button and verify focus returns to trigger
    await dialog
      .getByRole('button', { name: 'Close quiz', exact: true })
      .click()
    await expect(dialog).toHaveCount(0)
    await expect(trigger).toBeFocused()
  })

  test('skips canvas confetti under prefers-reduced-motion and closes via Continue to Site', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')

    const trigger = page.getByRole('button', {
      name: /Who Built the Tech\? Play the Quiz/i,
    })
    await trigger.click()

    const dialog = page.getByRole('dialog', { name: /Pioneers of Tech/i })
    for (let q = 1; q <= 5; q++) {
      const correctName = await getCurrentCorrectName(dialog)
      await dialog
        .getByRole('button', { name: new RegExp(correctName) })
        .click()
      const advanceLabel = q === 5 ? /See Results/i : /Next Question/i
      await dialog.getByRole('button', { name: advanceLabel }).click()
    }

    await expect(
      dialog.getByRole('heading', { name: /Celebration unlocked!/i })
    ).toBeVisible()
    await expect(page.locator('canvas')).toHaveCount(0)

    await dialog.getByRole('button', { name: /Continue to Site/i }).click()
    await expect(dialog).toHaveCount(0)
    await expect(trigger).toBeFocused()
  })

  test('traps Tab and Shift+Tab inside modal across wrong_first, question advance, and complete transitions', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Keyboard Tab focus-trap verification runs on desktop')

    await page.goto('/')
    await page
      .getByRole('button', { name: /Who Built the Tech\? Play the Quiz/i })
      .click()

    const dialog = page.getByRole('dialog', { name: /Pioneers of Tech/i })
    await expect(dialog).toBeVisible()

    const assertFocusContained = async (label) => {
      const beforeKey = await dialog.evaluate((el) =>
        el.contains(document.activeElement)
      )
      expect(beforeKey, `Focus dropped out of dialog in ${label}`).toBe(true)

      await page.keyboard.press('Tab')
      const afterTab = await dialog.evaluate((el) =>
        el.contains(document.activeElement)
      )
      expect(afterTab, `Tab escaped dialog in ${label}`).toBe(true)

      await page.keyboard.press('Shift+Tab')
      const afterShiftTab = await dialog.evaluate((el) =>
        el.contains(document.activeElement)
      )
      expect(afterShiftTab, `Shift+Tab escaped dialog in ${label}`).toBe(true)
    }

    // 1. After wrong_first (clicked button becomes disabled)
    const q1Correct = await getCurrentCorrectName(dialog)
    const buttons = getChoiceButtons(dialog)
    for (let i = 0; i < 4; i++) {
      const text = await buttons.nth(i).textContent()
      if (!text.includes(q1Correct)) {
        await buttons.nth(i).click()
        break
      }
    }
    await expect(dialog.getByText(/Not quite—here's a hint!/i)).toBeVisible()
    await assertFocusContained('wrong_first')

    // 2. After Next Question (previous stage unmounts)
    await dialog.getByRole('button', { name: /Next Question/i }).click()
    await expect(dialog.getByText('Question 2 of 5')).toBeVisible()
    await assertFocusContained('after Next Question')

    // 3. After completing round (See Results unmounts stage)
    for (let q = 2; q <= 5; q++) {
      const correctName = await getCurrentCorrectName(dialog)
      await dialog
        .getByRole('button', { name: new RegExp(correctName) })
        .click()
      const advanceLabel = q === 5 ? /See Results/i : /Next Question/i
      await dialog.getByRole('button', { name: advanceLabel }).click()
    }
    await expect(
      dialog.getByRole('heading', { name: /Celebration unlocked!/i })
    ).toBeVisible()
    await assertFocusContained('complete')

    // 4. Even if focus somehow lands on body, Tab/Shift+Tab pulls it back into dialog
    await page.evaluate(() => document.activeElement?.blur())
    await page.keyboard.press('Tab')
    const recapturedOnTab = await dialog.evaluate((el) =>
      el.contains(document.activeElement)
    )
    expect(recapturedOnTab, 'Tab from body must recapture into dialog').toBe(
      true
    )
  })

  test('renders quiz modal above ReturnToTopButton when page is scrolled past 300px', async ({
    page,
  }) => {
    await page.goto('/')
    // Scroll down enough to show ReturnToTopButton (>300px) while keeping hero button clickable via scrollIntoView
    await page.evaluate(() => window.scrollTo(0, 500))
    const returnToTop = page.getByRole('button', { name: /Return to top/i })
    await expect(returnToTop).toBeVisible()

    const trigger = page.getByRole('button', {
      name: /Who Built the Tech\? Play the Quiz/i,
    })
    await trigger.evaluate((el) => el.click())

    const dialog = page.getByRole('dialog', { name: /Pioneers of Tech/i })
    await expect(dialog).toBeVisible()

    const box = await returnToTop.boundingBox()
    expect(box).not.toBeNull()
    const topElementIsInsideDialog = await page.evaluate(
      ({ x, y }) => {
        const hit = document.elementFromPoint(x, y)
        const modal = document.querySelector('[role="dialog"]')
        return Boolean(modal && hit && modal.contains(hit))
      },
      { x: box.x + box.width / 2, y: box.y + box.height / 2 }
    )
    expect(topElementIsInsideDialog).toBe(true)
  })

  test('passes axe-core accessibility and internal overflow checks across all quiz states including 320px and revealed_miss', async ({
    page,
    isMobile,
  }) => {
    if (isMobile) {
      await page.setViewportSize({ width: 320, height: 568 })
    }

    await page.goto('/')
    await page
      .getByRole('button', { name: /Who Built the Tech\? Play the Quiz/i })
      .click()

    const dialog = page.getByRole('dialog', { name: /Pioneers of Tech/i })
    await expect(dialog).toBeVisible()

    const assertNoOverflow = async (label) => {
      const cardOverflow = await page.evaluate(() => {
        const card = document.querySelector('[role="dialog"] > div')
        return card ? card.scrollWidth > card.clientWidth : false
      })
      expect(cardOverflow, `Modal overflow detected in ${label}`).toBe(false)
    }

    // 1. Answering state
    await runAxeOnDialog(page)
    await assertNoOverflow('answering')

    // 2. Wrong first guess (hint state) + 3. Second wrong guess (revealed_miss)
    const q1Correct = await getCurrentCorrectName(dialog)
    const buttons = getChoiceButtons(dialog)
    const wrongIndices = []
    for (let i = 0; i < 4; i++) {
      const text = await buttons.nth(i).textContent()
      if (!text.includes(q1Correct)) wrongIndices.push(i)
    }

    await buttons.nth(wrongIndices[0]).click()
    await expect(dialog.getByText(/Not quite—here's a hint!/i)).toBeVisible()
    await runAxeOnDialog(page)
    await assertNoOverflow('wrong_first')

    await buttons.nth(wrongIndices[1]).click()
    await expect(dialog.getByText(`It's ${q1Correct}`)).toBeVisible()
    await runAxeOnDialog(page)
    await assertNoOverflow('revealed_miss')

    // 4. Revealed correct state on Q2
    await dialog.getByRole('button', { name: /Next Question/i }).click()
    const q2Correct = await getCurrentCorrectName(dialog)
    await dialog.getByRole('button', { name: new RegExp(q2Correct) }).click()
    await expect(dialog.getByText(`Spot on! ${q2Correct}`)).toBeVisible()
    await runAxeOnDialog(page)
    await assertNoOverflow('revealed_correct')

    // 5. Complete state
    await dialog.getByRole('button', { name: /Next Question/i }).click()
    for (let q = 3; q <= 5; q++) {
      const correctName = await getCurrentCorrectName(dialog)
      await dialog
        .getByRole('button', { name: new RegExp(correctName) })
        .click()
      const advanceLabel = q === 5 ? /See Results/i : /Next Question/i
      await dialog.getByRole('button', { name: advanceLabel }).click()
    }
    await expect(
      dialog.getByRole('heading', { name: /Celebration unlocked!/i })
    ).toBeVisible()
    await runAxeOnDialog(page)
    await assertNoOverflow('complete')
  })
})
