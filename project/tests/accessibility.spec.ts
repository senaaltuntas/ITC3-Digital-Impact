import AxeBuilder from '@axe-core/playwright'
import {expect, test} from '@playwright/test'

const routes = ['/', '/stress-angst', '/slaap-herstel', '/kennisbank', '/nieuws-projecten', '/zelfzorg-quiz', '/over-ons-contact', '/privacy', '/cookies']

test.describe('toegankelijkheid', () => {
  for (const route of routes) {
    test(`axe controleert ${route}`, async ({page}) => {
      await page.goto(route)
      const results = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa']).analyze()
      expect(results.violations).toEqual([])
    })

    test(`heeft taal, titel, landmark en koppen op ${route}`, async ({page}) => {
      await page.goto(route)
      await expect(page.locator('html')).toHaveAttribute('lang', 'nl')
      await expect(page).toHaveTitle(/MindBloom/)
      await expect(page.locator('main#main-content')).toBeVisible()
      await expect(page.getByRole('heading', {level: 1})).toHaveCount(1)
      await expect(page.getByRole('navigation', {name: 'Hoofdnavigatie'})).toBeVisible()
    })
  }

  test('controleert de interactieve mobiele menutoestand', async ({page}, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-mobile', 'Deze toestand is specifiek voor de mobiele navigatie.')
    await page.setViewportSize({width: 320, height: 800})
    await page.goto('/')
    const menuButton = page.getByRole('button', {name: /Navigatiemenu/})
    await menuButton.press('Enter')
    const results = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa']).analyze()
    expect(results.violations).toEqual([])
  })

  test('controleert formulierlabels en fouttoestand', async ({page}) => {
    await page.goto('/over-ons-contact#contactformulier')
    for (const label of ['Naam', 'E-mailadres', 'Onderwerp', 'Bericht']) {
      const field = label === 'Bericht' ? page.getByRole('textbox', {name: label}) : page.getByLabel(label)
      await expect(field).toBeVisible()
    }
    await page.getByRole('button', {name: 'Bericht verzenden'}).click()
    await expect(page.getByLabel('Naam')).toHaveAttribute('aria-invalid', 'true')
    const results = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa']).analyze()
    expect(results.violations).toEqual([])
  })

  test('controleert de quizvraagtoestand', async ({page}) => {
    await page.goto('/zelfzorg-quiz')
    await page.getByRole('button', {name: 'Start de quiz'}).click()
    await expect(page.getByRole('radio')).toHaveCount(3)
    const results = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa']).analyze()
    expect(results.violations).toEqual([])
  })
})
