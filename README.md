# MindBloom

MindBloom is een rustig en toegankelijk educatief webplatform over mentale gezondheid voor jongeren en studenten. De applicatie biedt begrijpelijke informatie over onder andere stress, angst, slaap en zelfzorg, zonder medische diagnoses te stellen. De verdere uitwerking van missie, impactinformatie en inhoudelijke hulpmiddelen volgt in de volgende fases.

## Status na Fase 1

De basis van MindBloom is afgerond:

- zeven hoofd-routes en juridische routes;
- gedeelde semantische layout met header, navigatie, main en footer;
- eigen MindBloom-branding en de basis van het kleurpalet;
- responsive basis vanaf 320px;
- toetsenbordbediening voor navigatie, skip-link en mobiel menu.

De inhoudelijke pagina's zijn op dit moment nog placeholders. De kennisbank, contactformulier, quiz, bronverwijzingen, volledige privacy- en cookie-informatie en geautomatiseerde tests staan open voor volgende fases.

## Technologieën

- React 19 en React DOM
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui en Base UI
- React Router
- Oxlint
- pnpm
- Playwright en `@axe-core/playwright`

De Playwright-suite gebruikt desktop Chromium en mobiele Chromium met een
mobiele viewport. `@axe-core/playwright` voert WCAG 2.1 A- en AA-controles uit.

## Installatie en lokaal starten

Vereisten: Node.js en pnpm.

```bash
cd project
pnpm install
pnpm dev
```

Open daarna de lokale URL die Vite toont.

## Controles en Playwright-tests

Voer vanuit `project/` de volgende commando's uit:

```bash
pnpm build
pnpm lint
pnpm exec playwright install chromium
pnpm exec playwright test
```

`pnpm exec playwright install chromium` is eenmalig nodig op een nieuwe machine
of CI-runner. De configuratie start lokaal automatisch de Vite-server op
`http://127.0.0.1:4173`. Tests draaien standaard headless in beide projecten.

Gerichte tests en UI-mode:

```bash
pnpm exec playwright test tests/navigation.spec.ts
pnpm exec playwright test tests/form.spec.ts --project=chromium-mobile
pnpm exec playwright test tests/accessibility.spec.ts --project=chromium-desktop
pnpm exec playwright test --ui
```

Na een run staat het HTML-rapport in `playwright-report/`; open het met
`pnpm exec playwright show-report`. Bij fouten bewaart Playwright automatisch
een screenshot, trace en video in `test-results/`. De formulier-tests mocken
de POST-response lokaal en testen dus geen echte Netlify-formulierontvangst.

De handmatige Fase 1-controle omvat de zeven routes, mobiele navigatie, Tab, Shift+Tab, Enter, Escape, de skip-link en een viewport van 320px.

## CI/CD en deployment

De GitHub Actions-workflow in
[`.github/workflows/playwright.yml`](./.github/workflows/playwright.yml) draait bij
pushes naar `main` en Pull Requests naar `main`. De workflow gebruikt Node.js 22,
pnpm 10.16.1, installeert vanuit `project/` met
`pnpm install --frozen-lockfile`, installeert Chromium met Linux-dependencies en
voert lint, build en beide bestaande Playwright-projecten uit. Bij een fout worden
het HTML-rapport en de relevante testresultaten als artifacts bewaard.

Na een geslaagde lint-, build- en Playwright-run op een push naar `main`
deployt dezelfde workflow de bestaande `project/dist` automatisch naar Netlify.
De deployment gebruikt `NETLIFY_SITE_ID` en `NETLIFY_AUTH_TOKEN` als GitHub
Actions-secrets en voert geen productie-deployment uit vanuit Pull Requests.
De Netlify CLI is vastgelegd als devDependency in `project/package.json` en het
lockfile. Stel beide secrets handmatig in via de repository-instellingen van
GitHub voordat je deze stap inschakelt.

De Netlify-instellingen staan in [`netlify.toml`](./netlify.toml). De base directory
is `project`, het buildcommando is `pnpm build` en de publish directory is
`dist` binnen die base directory (`project/dist` vanaf de repositoryroot). De
SPA-fallback staat zowel in `netlify.toml` als in
[`project/public/_redirects`](./project/public/_redirects), zodat ook een CLI-
deployment onbekende routes naar `index.html` stuurt. Bestaande statische
bestanden, downloads en afbeeldingen blijven rechtstreeks beschikbaar.

Voor branch protection moet je in GitHub handmatig voor `main` Pull Requests en
de geslaagde Actions-check verplicht maken. Controleer ook dat directe pushes
worden beperkt volgens de teamafspraken. De workflow maakt geen secrets aan en
heeft alleen leesrechten voor de repository.

## Netlify Forms en privacy vóór live gebruik

De statische Netlify Forms-definitie staat in
[`project/public/__forms.html`](./project/public/__forms.html). De definitie
gebruikt dezelfde formuliernaam en veldnamen als het React-formulier:
`contact`, `form-name`, `name`, `email`, `subject`, `message` en `bot-field`.
De lokale Playwright-tests mocken POST-responses en bewijzen geen echte Netlify-
ontvangst.

Vóór verwerking van echte persoonsgegevens moeten de verantwoordelijke
organisatie, privacycontactpersoon, rechtsgrond, bewaartermijn, toegangs- en
beveiligingsafspraken, verwerkersafspraken met Netlify en eventuele doorgifte
buiten de EER nog worden vastgesteld. Deze gegevens zijn niet ingevuld of
verzonnen; voer vóór publieke ingebruikname een succesvolle live formuliercheck
en een privacy/juridische controle uit. Zie ook de bestaande
[privacyverklaring](./project/src/pages/privacy/privacyPage.tsx).

## AI-gebruik en ontwikkelkeuzes

AI-ondersteuning is gebruikt voor analyse van de projectstructuur, codevoorstellen en controle van toetsenbordtoegankelijkheid. De gegenereerde voorstellen zijn handmatig beoordeeld, aangepast en lokaal gecontroleerd met browsercontroles, build en linting.

## Bronnen, licenties en privacy

MindBloom is een educatief schoolproject. De huidige placeholder-applicatie verzamelt geen persoonsgegevens en gebruikt geen externe inhoudelijke bronnen. Bij de inhoudelijke fases worden betrouwbare bronnen, licenties, bronvermelding en privacykeuzes toegevoegd.

## Reflectie en vervolg

De reflectie op moeilijke onderdelen, de volledig aangepaste gegenereerde code en verbeteringen die met meer tijd gewenst zijn, wordt aangevuld tijdens de volgende fases. Geplande vervolgstappen zijn onder andere:

- inhoudelijke en brononderbouwde pagina's;
- kennisbank, hulpmiddelen en quiz;
- contactformulier met validatie en honeypot;
- volledige juridische informatie;
- CI- en deploymentcontroles; de lokale Playwright- en axe-suite is toegevoegd in Fase 9.
