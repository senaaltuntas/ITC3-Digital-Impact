import {expect, test} from '@playwright/test'

const mainRoutes = [
  {path: '/', link: 'Home', heading: 'Ruimte om te begrijpen wat er in je omgaat.'},
  {path: '/stress-angst', link: 'Stress en angst', heading: 'Stress & angst begrijpen, stap voor stap'},
  {path: '/slaap-herstel', link: 'Slaap en herstel', heading: 'Slaap & herstel voor drukke dagen'},
  {path: '/kennisbank', link: 'Kennisbank', heading: 'Informatie om op jouw tempo te lezen'},
  {path: '/nieuws-projecten', link: 'Nieuws', heading: 'Wat er speelt en waar we aan werken'},
  {path: '/zelfzorg-quiz', link: 'Zelfzorg', heading: 'Kleine stappen voor drukke dagen'},
  {path: '/over-ons-contact', link: 'Over ons', heading: 'Over MindBloom en contact'},
]

test.describe('navigatie', () => {
  for (const route of mainRoutes) {
    test(`opent ${route.path} met de actieve navigatielink`, async ({page}) => {
      await page.goto(route.path)

      await expect(page).toHaveURL(new RegExp(`${route.path === '/' ? '/$' : `${route.path}$`}`))
      await expect(page.getByRole('heading', {name: route.heading})).toBeVisible()
      await expect(page.getByRole('link', {name: route.link, exact: true})).toHaveClass(/is-active/)
    })
  }

  test('opent beide juridische routes', async ({page}) => {
    await page.goto('/privacy')
    await expect(page.getByRole('heading', {name: /privacyverklaring/i})).toBeVisible()

    await page.goto('/cookies')
    await expect(page.getByRole('heading', {name: /cookieverklaring/i})).toBeVisible()
  })

  test('toont een bruikbare 404-pagina', async ({page}) => {
    await page.goto('/bestaat-niet')

    await expect(page.getByRole('heading', {name: /pagina niet gevonden/i})).toBeVisible()
    await expect(page.getByRole('link', {name: /naar de homepage/i})).toBeVisible()
  })

  test('werkt met interne CTA, hashnavigatie en downloadfocus', async ({page}) => {
    await page.goto('/')
    await page.getByRole('link', {name: 'Ontdek de onderwerpen'}).click()
    await expect(page).toHaveURL(/\/stress-angst$/)

    await page.goto('/kennisbank')
    await page.getByRole('link', {name: 'Download de ademhalingskaart'}).click()
    await expect(page).toHaveURL(/\/kennisbank#hulpmiddelen$/)
    await expect(page.locator('#hulpmiddelen')).toBeFocused()
  })

  test('biedt downloadbestanden en veilige externe bronlinks aan', async ({page, request}) => {
    await page.goto('/kennisbank')

    const downloads = page.locator('#hulpmiddelen a[download]')
    await expect(downloads).toHaveCount(3)
    for (const download of await downloads.all()) {
      const href = await download.getAttribute('href')
      expect(href).toMatch(/^\/downloads\//)
      const response = await request.get(href ?? '')
      expect(response.ok()).toBeTruthy()
    }

    const source = page.getByRole('link', {name: /Thuisarts.nl/}).first()
    await expect(source).toHaveAttribute('target', '_blank')
    await expect(source).toHaveAttribute('rel', /noopener/)
  })

  test('bedient het mobiele menu met toetsenbord en herstelt focus', async ({page}, testInfo) => {
    test.skip(testInfo.project.name !== 'chromium-mobile', 'Deze interactie is specifiek voor de mobiele navigatie.')
    await page.setViewportSize({width: 320, height: 800})
    await page.goto('/')

    const menuButton = page.getByRole('button', {name: /Navigatiemenu/})
    await menuButton.focus()
    await menuButton.press('Enter')
    await expect(page.getByRole('button', {name: /Navigatiemenu sluiten/})).toBeVisible()
    await expect(page.getByRole('link', {name: 'Home', exact: true})).toBeFocused()

    await page.getByRole('link', {name: 'Stress en angst', exact: true}).focus()
    await page.keyboard.press('Shift+Tab')
    await expect(page.getByRole('link', {name: 'Home', exact: true})).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.getByRole('link', {name: 'Stress en angst', exact: true})).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('button', {name: /Navigatiemenu openen/})).toBeFocused()

    await page.getByRole('button', {name: /Navigatiemenu openen/}).press('Space')
    await expect(page.getByRole('link', {name: 'Home', exact: true})).toBeFocused()
  })
})
