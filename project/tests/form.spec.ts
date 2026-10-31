import {expect, test} from '@playwright/test'
import type {Page} from '@playwright/test'

async function openForm(page: Page) {
  await page.goto('/over-ons-contact#contactformulier')
  await expect(page.getByRole('heading', {name: 'Stuur een bericht'})).toBeVisible()
}

async function fillValidForm(page: Page) {
  await page.getByLabel('Naam').fill('Testpersoon')
  await page.getByLabel('E-mailadres').fill('test@example.com')
  await page.getByLabel('Onderwerp').fill('Een vraag')
  await page.getByRole('textbox', {name: 'Bericht'}).fill('Dit is een testbericht.')
}

test.describe('contactformulier', () => {
  test('heeft gekoppelde labels en verplichte velden', async ({page}) => {
    await openForm(page)
    for (const label of ['Naam', 'E-mailadres', 'Onderwerp', 'Bericht']) {
      const field = label === 'Bericht' ? page.getByRole('textbox', {name: label}) : page.getByLabel(label)
      await expect(field).toHaveAttribute('required', '')
      await expect(field).toHaveAttribute('id')
    }
  })

  test('toont toegankelijke fouten en focust het eerste foutieve veld', async ({page}) => {
    await openForm(page)
    await page.getByRole('button', {name: 'Bericht verzenden'}).click()

    await expect(page.getByRole('alert')).toContainText('Controleer je invoer')
    await expect(page.getByLabel('Naam')).toHaveAttribute('aria-invalid', 'true')
    await expect(page.getByLabel('Naam')).toHaveAttribute('aria-describedby', 'name-error')
    await expect(page.getByLabel('Naam')).toBeFocused()

    await page.getByLabel('Naam').fill('Testpersoon')
    await page.getByLabel('E-mailadres').fill('geen-email')
    await page.getByRole('button', {name: 'Bericht verzenden'}).click()
    await expect(page.getByLabel('E-mailadres')).toHaveAttribute('aria-invalid', 'true')
    await expect(page.getByLabel('E-mailadres')).toBeFocused()
  })

  test('verzendt geldige invoer met een gemockte succesvolle response', async ({page}) => {
    await openForm(page)
    await fillValidForm(page)
    await page.route('http://127.0.0.1:4173/', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({status: 200, body: 'ok'})
      } else {
        await route.continue()
      }
    })

    await page.getByRole('button', {name: 'Bericht verzenden'}).press('Space')
    await expect(page.getByRole('status')).toContainText('Je bericht is verzonden!')
    await expect(page.getByLabel('Naam')).toHaveValue('')
  })

  test('toont een foutstatus en behoudt invoer bij een mislukte response', async ({page}) => {
    await openForm(page)
    await fillValidForm(page)
    await page.route('http://127.0.0.1:4173/', async (route) => {
      if (route.request().method() === 'POST') {
        await route.fulfill({status: 500, body: 'error'})
      } else {
        await route.continue()
      }
    })

    await page.getByRole('button', {name: 'Bericht verzenden'}).click()
    await expect(page.getByRole('alert')).toContainText('technisch niet gelukt')
    await expect(page.getByLabel('Naam')).toHaveValue('Testpersoon')
    await expect(page.getByRole('textbox', {name: 'Bericht'})).toHaveValue('Dit is een testbericht.')
  })

  test('blokkeert een ingevuld honeypotveld zonder POST-verzoek', async ({page}) => {
    await openForm(page)
    await page.locator('#bot-field').evaluate((field) => {
      field.parentElement?.classList.remove('hidden')
    })
    await page.locator('#bot-field').fill('spam')
    await fillValidForm(page)
    let postCount = 0
    page.on('request', (request) => {
      if (request.method() === 'POST') postCount += 1
    })

    await page.getByRole('button', {name: 'Bericht verzenden'}).click()
    await expect(page.getByRole('alert')).toContainText('niet worden verwerkt')
    expect(postCount).toBe(0)
  })

  test('is volledig met toetsenbord te bedienen', async ({page}) => {
    await openForm(page)
    await page.getByLabel('Naam').focus()
    await page.keyboard.press('Tab')
    await expect(page.getByLabel('E-mailadres')).toBeFocused()
    await page.keyboard.press('Shift+Tab')
    await expect(page.getByLabel('Naam')).toBeFocused()
    await fillValidForm(page)
    await page.getByRole('button', {name: 'Bericht verzenden'}).press('Enter')
  })
})
