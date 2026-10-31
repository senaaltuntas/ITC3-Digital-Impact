import {expect, test} from '@playwright/test'

test.describe('zelfzorgquiz', () => {
  test('doorloopt acht vragen met toetsenbord en toont resultaat', async ({page}) => {
    await page.goto('/zelfzorg-quiz')
    await page.getByRole('button', {name: 'Start de quiz'}).press('Enter')

    for (let question = 1; question <= 8; question += 1) {
      await expect(page.locator('p').filter({hasText: `Vraag ${question} van 8`})).toBeVisible()
      const radios = page.getByRole('radio')
      await radios.first().focus()
      await radios.first().press('ArrowDown')
      await radios.nth(1).press('Space')
      await page.getByRole('button', {name: 'Bevestig antwoord'}).press('Space')
      await expect(page.getByRole('status')).toBeVisible()
      const nextName = question === 8 ? 'Bekijk mijn kennisresultaat' : 'Volgende vraag'
      await page.getByRole('button', {name: nextName}).press('Enter')
    }

    await expect(page.getByRole('heading', {name: 'Je kennisresultaat'})).toBeVisible()
    await expect(page.getByText(/ van 8 juist/)).toBeVisible()
    await expect(page.getByText(/geen diagnose, risicoscore/)).toBeVisible()
  })

  test('reset de quiz en de score', async ({page}) => {
    await page.goto('/zelfzorg-quiz')
    await page.getByRole('button', {name: 'Start de quiz'}).click()
    for (let question = 1; question <= 8; question += 1) {
      await page.getByRole('radio').first().check()
      await page.getByRole('button', {name: 'Bevestig antwoord'}).click()
      await page.getByRole('button', {name: question === 8 ? 'Bekijk mijn kennisresultaat' : 'Volgende vraag'}).click()
    }
    await page.getByRole('button', {name: 'Opnieuw beginnen'}).click()

    await expect(page.locator('p').filter({hasText: 'Vraag 1 van 8'})).toBeVisible()
    await expect(page.getByText('0 juiste antwoorden tot nu toe')).toBeVisible()
  })

  test('gebruikt geen server voor quizgegevens', async ({page}) => {
    const serverRequests: string[] = []
    page.on('request', (request) => {
      if (request.method() !== 'GET') serverRequests.push(request.method())
    })
    await page.goto('/zelfzorg-quiz')
    await page.getByRole('button', {name: 'Start de quiz'}).click()
    await page.getByRole('radio').first().check()
    await page.getByRole('button', {name: 'Bevestig antwoord'}).click()
    expect(serverRequests).toEqual([])
  })
})
