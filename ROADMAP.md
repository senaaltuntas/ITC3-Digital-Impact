# MindBloom - Roadmap Digital Impact Platform

MindBloom wordt een rustig, betrouwbaar en toegankelijk maatschappelijk platform voor jongeren en studenten rond mentale gezondheid. De inhoud helpt bezoekers bij thema's zoals stress, angst, hyperventilatie, slaap en zelfzorg, zonder diagnoses te stellen. Teksten worden geschreven in duidelijk Nederlands op B1-niveau.

Deze roadmap volgt de opdracht uit [`opgave/readme.md`](./opgave/readme.md), [`opgave/next-steps.md`](./opgave/next-steps.md) en de richtlijnen uit [`AGENTS.md`](./AGENTS.md). Elke feature wordt afzonderlijk ontwikkeld op een GitHub feature branch, gecontroleerd met de relevante tests en daarna via een Pull Request beoordeeld. Er wordt niet rechtstreeks naar `main` gecommit.

## Fase 0 - Projectsetup en roadmap

**Branch:** `feature/project-setup`

- [x] De React/TypeScript-projectinstallatie in [`project/`](./project/) controleren, inclusief Vite, Tailwind CSS, shadcn/ui, React Router en Oxlint.
- [x] De AI-instructies en projectrichtlijnen vastleggen in [`AGENTS.md`](./AGENTS.md).
- [x] De opdracht en vervolgstappen in [`opgave/`](./opgave/) analyseren.
- [x] Deze roadmap aanmaken in [`ROADMAP.md`](./ROADMAP.md), met logische fases, feature branches, controles en Pull Requests.

## Huidige status

### Al uitgevoerd en gecontroleerd

- [x] De applicatie staat in de map [`project/`](./project/).
- [x] React 19 en React DOM zijn geïnstalleerd in [`project/package.json`](./project/package.json).
- [x] TypeScript is geïnstalleerd en geconfigureerd via [`project/tsconfig.json`](./project/tsconfig.json) en [`project/tsconfig.app.json`](./project/tsconfig.app.json).
- [x] Vite is geïnstalleerd en geconfigureerd in [`project/vite.config.ts`](./project/vite.config.ts).
- [x] Tailwind CSS 4 is geïnstalleerd en gekoppeld aan Vite in [`project/vite.config.ts`](./project/vite.config.ts) en [`project/src/main.css`](./project/src/main.css).
- [x] shadcn/ui is geconfigureerd via [`project/components.json`](./project/components.json) en er is een eerste Button-component aanwezig in [`project/src/components/ui/button.tsx`](./project/src/components/ui/button.tsx).
- [x] React Router is als dependency aanwezig in [`project/package.json`](./project/package.json).
- [x] De React Compiler is geconfigureerd in [`project/vite.config.ts`](./project/vite.config.ts).
- [x] Oxlint is als linter geïnstalleerd en heeft een configuratie in [`project/.oxlintrc.json`](./project/.oxlintrc.json).


### Openstaand na Fase 1

- [x] De inhoudelijke pagina's, formulieren, quiz en juridische teksten uit de volgende fases toegevoegd en gecontroleerd.
  - De privacyverklaring beschrijft de werkelijke Netlify Forms-verwerking en de beperkingen van het educatieve demonstratieformulier.
- [x] Playwright en `@axe-core/playwright` toegevoegd voor E2E- en toegankelijkheidstesten.
- [x] GitHub Actions en Netlify geconfigureerd, inclusief automatische deployment en geslaagde CI-tests.
  - Branch protection is niet instelbaar door de beperkte autograderrechten. De docent heeft bevestigd dat dit geen probleem is.
- [x] De einddocumentatie en reflectie verder aanvullen in [`README.md`](./README.md).


## Werkwijze per feature

Voor elke fase:

1. Controleer dat de vorige feature werkt en dat de relevante roadmap-taken zijn afgevinkt.
2. Maak een branch vanaf `main`, bijvoorbeeld `feature/mindbloom-branding`.
3. Implementeer alleen de taken van die feature.
4. Gebruik duidelijke commits die de wijzigingen logisch beschrijven.
5. Controleer lokaal met build, lint en de relevante Playwright- of toegankelijkheidstest.
6. Werk de checkboxen bij en beschrijf eventuele keuzes of beperkingen.
7. Open een Pull Request en vraag indien gewenst een medestudent om peer review.
8. Merge na geslaagde checks en verwerk eventuele reviewfeedback.

## Fase 1 - Fundament, informatiearchitectuur en branding

**Branch:** `feature/mindbloom-foundation`

- [x] Bevestig de cursusstructuur binnen `project/src/` met de mappen `pages/`, `components/`, `navigation/`, `layouts/` en `hooks/`.
- [x] Sluit React Router aan met een gedeelde layout, semantische `header`, `nav`, `main` en `footer`.
- [x] Definieer de zeven hoofd-routes:
  - [x] Home
  - [x] Stress & Angst
  - [x] Slaap & Herstel
  - [x] Kennisbank
  - [x] Nieuws & Projecten
  - [x] Zelfzorg & Quiz
  - [x] Over Ons & Contact
- [x] Definieer duidelijk bereikbare juridische routes `/privacy` (Privacyverklaring) en `/cookies` (Cookieverklaring), ook buiten de zeven hoofd-routes.
- [x] Voeg een duidelijke 404-pagina en een bruikbare fallback voor onbekende routes toe.
- [x] Ontwerp de MindBloom-branding met een origineel logo als eigen SVG of WebP, zonder auteursrechtelijk beschermde assets te kopiëren.
- [x] Leg het kleurpalet vast: primary `#2F6F57`, secondary `#7FB089`, accent `#DCEFD9`, achtergrond `#FAFCF9` en tekst `#1F2937`.
- [x] Controleer kleurcontrast op normale en grote tekst volgens WCAG 2.1 AA met een vastgelegde controle. De gebruikte tekst- en focuskleuren halen minimaal 5,01:1; de laagste relevante ratio is de footerlink op de footerachtergrond.
- [x] Bouw een mobile-first basislayout vanaf 320px, met consistente typografie, spacing, containerbreedtes en zichtbare focusindicatoren.
- [x] Maak herbruikbare componenten voor navigatie, footer, buttons en skip-link. Cards, breadcrumbs en alerts worden toegevoegd wanneer een volgende feature ze nodig heeft.
- [x] Zorg dat alle links, knoppen en navigatiemenu's volledig zonder muis bedienbaar zijn met Tab, Shift+Tab, Enter en Space. Tab, Shift+Tab en Enter zijn handmatig gecontroleerd; Space opent en sluit het mobiele menu. Gewone navigatielinks gebruiken Enter.
- [x] Controleer dat Tab en Shift+Tab in elke layout een logische en zichtbare focusvolgorde volgen, zonder focusvallen.
- [x] Zorg dat geopende mobiele menu's, dropdowns en andere tijdelijke overlays met Escape sluiten en de focus correct terugbrengen waar dit van toepassing is.
- [x] Zorg dat alle interactieve elementen een altijd duidelijk zichtbare focusindicator hebben die aan WCAG 2.1 AA voldoet.
- [x] Controleer toetsenbordbediening, focusvolgorde, semantische landmarks en reduced-motion gedrag. De fase-1-controle is uitgevoerd; uitgebreide toegankelijkheidstesten met Playwright, axe en screenreader blijven gepland voor Fase 8 en 9.

**Controle vóór de PR:** TypeScript-build, Oxlint, handmatige routecheck op 320px en desktop, toetsenbordcheck en contrastcheck.

## Fase 2 - Home, missie en impact

**Branch:** `feature/homepage`

- [x] Bouw de homepage met een rustige hero-sectie, duidelijke headline, ondersteunende tekst, eigen visual/logo en een primaire CTA.
- [x] Laat de CTA naar een concrete vervolgstap gaan, zoals de kennisbank, quiz of contactpagina.
- [x] Voeg de missie toe: jongeren begrijpelijke en betrouwbare steun bieden bij mentale gezondheid.
- [x] Voeg de visie toe: een omgeving waarin jongeren eerder informatie en hulp durven zoeken.
- [x] Presenteer concrete projecten en maatschappelijke context met controleerbare cijfers, bronvermelding en projectstatus. De homepage toont Sciensano-cijfers over angst- en depressieve symptomen (oktober 2025), inclusief bron en onderzoeksbeperkingen. Daarnaast beschrijft MindBloom de concrete onderdelen van het platform (informatie over mentale gezondheid, kennisbank en zelfzorgquiz) en drie doelstellingen. Er worden geen eigen maatschappelijke impactresultaten geclaimd zonder metingen.
- [x] Gebruik geen verzonnen organisatiegegevens of impactcijfers als echte feiten; gebruik anders expliciet gelabelde doelstellingen of voorbeelddata.
- [x] Voeg een korte route naar hulp toe met een duidelijke disclaimer dat MindBloom geen medische diagnose of vervanging voor professionele hulp biedt.

**Controle vóór de PR:** responsive visuele controle, CTA-navigatie, screenreader-benaming van de hero en controle op feitelijke bronvermelding.

## Fase 3 - Thema-informatie: Stress & Angst en Slaap & Herstel

**Branch:** `feature/mental-health-topics`

- [x] Bouw de pagina Stress & Angst met begrijpelijke uitleg over stress, angst en hyperventilatie.
- [x] Geef laagdrempelige zelfzorgtips en een duidelijke grens tussen algemene informatie en professionele hulp.
- [x] Bouw de pagina Slaap & Herstel met informatie over slaapgewoonten, herstel en wanneer hulp zoeken verstandig is.
- [x] Voeg waarschuwingen en hulpverwijzingen toe waar de inhoud gevoelig kan zijn.
- [x] Onderbouw medische en psychologische informatie met betrouwbare bronnen, zoals overheid, wetenschappelijk onderzoek of erkende organisaties.
- [x] Toon bronverwijzingen duidelijk bij de relevante inhoud en registreer publicatie- of raadpleegdatum waar nodig.
- [x] Maak alle informatieve secties scanbaar met duidelijke koppen, korte alinea's, lijsten en voldoende witruimte.

**Controle vóór de PR:** inhoudelijke broncontrole, linkcheck, leesbaarheid op B1-niveau, toetsenbordnavigatie en mobiele weergave.

## Fase 4 - Kennisbank, FAQ en hulpmiddelen

**Branch:** `feature/knowledge-base`

- [x] Bouw de Kennisbank met artikelen of informatiekaarten over stress, angst, hyperventilatie, slaap en zelfzorg.
- [x] Voeg categorieën of filters toe die ook met toetsenbord en screenreader bruikbaar zijn.
- [x] Voeg een FAQ toe met native, toegankelijke disclosure-elementen of een correct ARIA-patroon.
- [x] Voeg downloadbare hulpmiddelen toe, bijvoorbeeld een ademhalingskaart, slaapdagboek of zelfzorg-checklist.
- [x] Controleer dat downloads een duidelijke naam, bestandstype en korte inhoudsbeschrijving hebben.
- [x] Vermeld bronnen bij artikelen, FAQ-antwoorden en downloads.
- [x] Voeg een niet-diagnostische disclaimer en hulpverwijzing toe aan de kennisbank.

**Controle vóór de PR:** downloadlinks, FAQ-bediening met toetsenbord, focusbeheer, bronvermelding en toegankelijkheid van documenten.

## Fase 5 - Nieuws, projecten en actie

**Branch:** `feature/news-projects-action`

- [x] Bouw de pagina Nieuws & Projecten met actuele berichten, projectkaarten, datum, status en bron.
- [x] Maak onderscheid tussen nieuws, eigen projectupdates en toekomstige plannen.
- [x] Zorg dat actualiteiten feitelijk, controleerbaar en niet misleidend zijn.
- [x] Voeg een actieblok toe met mogelijkheden voor vrijwilligerswerk, samenwerking, donatie of een petitie.
- [x] Beschrijf per actie wat iemand kan doen, voor wie dit bedoeld is en wat de volgende stap is.
- [x] Voeg een laagdrempelig vrijwilligers- of interessepad toe dat naar het contactformulier leidt.
- [x] Maak externe links herkenbaar en laat ze veilig en toegankelijk openen.

**Controle vóór de PR:** navigatie vanaf nieuws en actie-CTA's, linkstatussen, toetsenbordbediening en controle op rechten/licenties van media.

## Fase 6 - Zelfzorg en interactieve quiz

**Branch:** `feature/self-care-quiz`

- [x] Bouw de pagina Zelfzorg & Quiz met haalbare, niet-veroordelende zelfzorgsuggesties.
- [x] Ontwerp een interactieve quiz of mini-game over mentale gezondheid die kennis en zelfreflectie stimuleert.
- [x] Zorg dat de quiz geen medische diagnose, risicoscore of behandeladvies claimt.
- [x] Voeg duidelijke vraagstatus, antwoordfeedback, voortgang en een opnieuw-starten-knop toe.
- [x] Maak elk quizonderdeel volledig zonder muis bedienbaar: gebruik Tab/Shift+Tab voor de logische volgorde en Enter/Space om antwoorden, navigatie en opnieuw starten te activeren.
- [x] Zorg dat quizdialogen, helpteksten of andere geopende tijdelijke onderdelen met Escape sluiten waar dit van toepassing is, met correct focusbeheer.
- [x] Maak de quiz bruikbaar zonder kleur als enige betekenisdrager en geef vraagstatus, voortgang en feedback ook programmatisch door aan screenreaders.
- [x] Voeg aan het resultaat een passende disclaimer en verwijzing naar professionele hulp of betrouwbare bronnen toe.
- [x] Houd quizdata lokaal en verzamel geen persoonsgegevens zonder expliciete noodzaak en toestemming.

**Controle vóór de PR:** correcte score- en resetlogica, foutloze voortgang, toetsenbord- en screenreader-flow, mobiele bediening en niet-diagnostische formulering.

## Fase 7 - Over Ons, contact en transparantie

**Branch:** `feature/about-contact-transparency`

- [x] Bouw de pagina Over Ons & Contact met team- of organisatietekst, rollen en alleen gepubliceerde gegevens waarvoor toestemming bestaat.
- [x] Voeg teamfoto's en korte biografieën toe wanneer die inhoudelijk relevant zijn; gebruik alleen eigen, rechtenvrije of correct gelicentieerde foto's en regel vooraf schriftelijke toestemming en privacy voor herkenbare personen.
- [x] Behandel de verplichte contactgegevens uit de opdracht: een fysiek adres, een e-mailadres en een KBO-nummer.
- [x] Gebruik voor MindBloom als educatief project uitsluitend duidelijk gelabelde voorbeeld- of fictieve organisatiegegevens wanneer echte gegevens niet van toepassing zijn; presenteer fictieve namen, adressen, e-mailadressen, KBO-nummers of andere organisatiegegevens nooit als echt.
- [x] Voeg transparantie toe over organisatie, financiering, inkomsten/uitgaven of een jaarverslag; label ontbrekende gegevens als nog te publiceren.
- [x] Bouw een contactformulier met gekoppelde labels, verplichte velden, client-side validatie en begrijpelijke foutmeldingen.
- [x] Voeg een honeypotveld toe dat voor normale gebruikers verborgen maar niet verwarrend is, en blokkeer inzendingen wanneer het veld is ingevuld.
- [x] Verwerk geldige berichten via Netlify Forms, met werkende validatie, foutafhandeling en honeypot-spamcontrole. De ontvangst is live getest, de toegang is beperkt tot de projectbeheerder en testinzendingen zijn verwijderd.
- [x] Zorg dat alle formuliervelden echte, gekoppelde labels en passende instructies hebben en dat Tab/Shift+Tab een logische volgorde volgt.
- [x] Toon duidelijke validatiefouten naast het juiste veld, koppel ze programmatisch aan dat veld en maak ze voor screenreaders beschikbaar.
- [x] Toon succes-, fout- en spamstatusmeldingen als toegankelijke statusmeldingen die screenreaders correct kunnen voorlezen, zonder ingevulde data onnodig te verliezen.
- [x] Controleer dat het volledige contactformulier zonder muis werkt en dat Enter/Space de juiste acties uitvoeren.
- [x] Toon een duidelijke successtatus en een expliciete foutstatus; verlies bij fouten geen ingevulde gebruikersdata.
- [x] Bouw de route `/privacy` met uitleg over gegevensverwerking, doeleinden, opslag, rechten en de beperkingen van het educatieve demonstratieformulier.
  - De website is bedoeld voor fictieve testgegevens; volledige AVG-conformiteit voor echte persoonsgegevens wordt niet geclaimd.
- [x] Bouw de duidelijk bereikbare route `/cookies` (Cookieverklaring) met gebruikte cookies, doelen, bewaartermijnen, eventuele toestemming en beheeropties volgens de AVG/GDPR.
- [x] Link beide juridische routes vanuit de footer, het contactformulier en andere relevante plekken.
- [x] Voeg de onderwijsproject-disclaimer uit `opgave/next-steps.md` toe aan de footer of juridische informatie.
- [x] Voeg crisis- en hulpinformatie toe zonder te suggereren dat MindBloom een spoeddienst is.

**Controle vóór de PR:** geldige en ongeldige formulieren, honeypotgedrag, foutmeldingen via screenreader, privacytekst, contactlinks en volledige toetsenbordflow.

## Fase 8 - Toegankelijkheid en kwaliteitscontrole

**Branch:** `feature/accessibility-quality`

- [x] Controleer alle pagina's op WCAG 2.1 Level AA: contrast, focus, headings, landmarks, labels, alt-teksten, links, foutmeldingen en toetsenbordbediening.
- [x] Test alle links, knoppen, navigatiemenu's, formulieren, quizonderdelen en andere interactieve elementen volledig zonder muis.
- [x] Controleer per route de focusvolgorde met Tab en Shift+Tab, correcte activatie met Enter en Space, en het sluiten van geopende menu's/dialogen met Escape waar dit van toepassing is.
- [x] Controleer dat focusindicatoren altijd zichtbaar blijven, ook bij menu's, validatiefouten, statusmeldingen en focusverplaatsing na een actie.
- [x] Controleer met een screenreader of belangrijke informatie, veldnamen, instructies, validatiefouten en statusmeldingen correct worden voorgelezen.
- [x] Controleer responsiviteit op minimaal 320px, mobiel, tablet en desktop.
- [x] Controleer zoom tot 200%, reflow, tekstafstand en gebruik zonder muis.
- [x] Voeg ontbrekende `alt`-teksten toe; markeer decoratieve afbeeldingen correct als decoratief.
- [x] Controleer taalinstelling, documenttitel, meta description en route-specifieke paginatitels.
- [x] Test reduced motion en zorg dat animaties geen informatie of bediening blokkeren.
- [x] Controleer alle externe bronnen, downloads, e-mailadressen, formulieren en foutpaden.
- [x] Voer naast automatische audits een handmatige WCAG-controle uit met toetsenbord en screenreader, omdat automatische tests niet alle toegankelijkheidsproblemen ontdekken.

**Controle vóór de PR:** handmatige accessibility-check in Chromium met toetsenbord en screenreader, Lighthouse of vergelijkbare audit, volledige lint/build en een regressiecheck van alle routes.

## Fase 9 - Playwright E2E- en toegankelijkheidstesten

**Branch:** `feature/playwright-tests`

- [x] Voeg Playwright als dev dependency toe en maak een `playwright.config.ts` met de lokale Vite-server als `webServer`.
- [x] Configureer minimaal Chromium en een mobiele viewport; voeg Firefox/WebKit toe als de beschikbare CI-tijd dit toelaat.
- [x] Voeg `@axe-core/playwright` toe voor automatische toegankelijkheidscontroles.
- [x] Schrijf `tests/navigation.spec.ts` voor de navigatie naar alle zeven pagina's, actieve route en 404-route.
- [x] Schrijf `tests/form.spec.ts` voor lege/ongeldige invoer, correcte invoer en de honeypot-spamfilter.
- [x] Schrijf `tests/accessibility.spec.ts` voor de pagina's en kritieke flows met axe-regels plus expliciete controles op landmarks, labels en focus.
- [x] Voeg expliciete Playwright-toetsenbordtests toe voor links, knoppen en navigatiemenu's: Tab/Shift+Tab volgen de juiste volgorde en Enter/Space activeren de juiste bediening.
- [x] Test in Playwright het contactformulier volledig met toetsenbord, inclusief focusvolgorde, gekoppelde labels, validatiefouten, screenreader-vriendelijke statusmeldingen en honeypot-blokkade.
- [x] Test in Playwright de quiz volledig met toetsenbord, inclusief Tab/Shift+Tab, Enter/Space, vraagstatus, antwoordfeedback, resetten en Escape waar van toepassing.
- [x] Test dat geopende menu's en dialoogvensters met Escape sluiten en focus correct terugkeert waar dit van toepassing is.
- [x] Test de quizflow, antwoordfeedback en resetten.
- [x] Test mobiele navigatie, CTA's, downloads en contactlinks.
- [x] Voeg testdata en selectors toe volgens stabiele rol-, label- en tekstselectors; vermijd onnodige CSS-selectors.
- [x] Documenteer lokaal uitvoeren, UI-mode, headless mode en rapport bekijken in [`README.md`](./README.md).

**Controle vóór de PR:** `pnpm exec playwright test` geslaagd, inclusief mobiele tests en toegankelijkheidschecks.

## Fase 10 - CI/CD, Netlify en branch protection

**Branch:** `feature/ci-cd-deployment`

- [x] Maak `.github/workflows/playwright.yml` met checkout, Node.js, installatie vanuit `project/`, Playwright-browsers, E2E-tests en upload van het rapport bij fouten.
- [x] Gebruik in CI dezelfde package manager en lockfile als lokaal; controleer vooraf dat de gekozen installatiemethode consistent is met pnpm.
- [x] Laat de workflow draaien op pushes naar `main` en op Pull Requests naar `main`.
- [x] Configureer Netlify met `project` als base directory, de juiste buildopdracht en `project/dist` als publish directory.
- [x] Controleer de Netlify-deployment op routes, refresh van deep links, assets, formuliergedrag en mobiele weergave.
- [x] Voeg de live URL pas toe aan [`README.md`](./README.md) nadat de deployment is gecontroleerd.
- [x] Stel branch protection voor `main` in met verplichte Pull Requests en geslaagde CI-checks; een goedkeuring door een medestudent is niet verplicht.
  - Niet uitvoerbaar wegens beperkte repositoryrechten door de autograder. Bevestigd door de docent; geen probleem voor de opdracht.
- [x] Controleer dat geen secrets, persoonlijke gegevens of niet-gelicentieerde assets in de repository terechtkomen.
  - Netlify-inloggegevens worden via GitHub Secrets beheerd, persoonlijke contactgegevens worden niet gepubliceerd en de gebruikte afbeeldingen zijn eigen of toegestane assets.

**Controle vóór de PR:** geslaagde GitHub Actions-run, werkende Netlify-preview en gecontroleerde productie-URL.

## Fase 11 - README, eindcontrole en oplevering

**Branch:** `feature/project-documentation`

- [x] Werk [`README.md`](./README.md) bij volgens de verplichte structuur uit de opdracht:
  - [x] Vermeld de naam van de applicatie: MindBloom.
  - [x] Geef een korte beschrijving van de applicatie, doelgroep, maatschappelijke relevantie en missie.
  - [x] Beschrijf de belangrijkste functionaliteiten, waaronder hero en impact, kennisbank en educatie, actie en contact, transparantie en juridische informatie, en de quiz.
  - [x] Beschrijf installatie, lokaal gebruik en testen, inclusief de relevante pnpm-commando's, development server, build, lint en Playwright.
  - [x] Vermeld alle gebruikte technologieën en tools.
  - [x] Vermeld welke AI-tool(s) zijn gebruikt en waarvoor, bijvoorbeeld voor analyse, planning, codevoorstellen, teksten, toegankelijkheidscontrole of tests.
  - [x] Beschrijf problemen die tijdens de ontwikkeling zijn tegengekomen en hoe deze zijn opgelost.
  - [x] Beschrijf wat het moeilijkste onderdeel van het project was.
  - [x] Beschrijf welke onderdelen van gegenereerde code zelf zijn aangepast, gecontroleerd of verbeterd.
  - [x] Beschrijf wat met meer tijd nog verbeterd zou worden.
- [x] Documenteer de gekozen stack: React, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router, Oxlint en Playwright.
- [x] Voeg bronvermelding, licenties, privacykeuzes, onderwijsproject-disclaimer en beperkingen van de fictieve/educatieve organisatie toe.
- [x] Beschrijf de GitHub feature branches, Pull Requests, eventuele peer reviews en belangrijkste AI-ondersteunde keuzes.
- [x] Voeg de Netlify-live URL, CI-status en testcommando's toe wanneer deze beschikbaar zijn.
- [x] Loop de volledige functionele checklist door:
  - [x] Zeven pagina's werken en zijn onderling bereikbaar.
  - [x] Home bevat hero, CTA, missie, visie en concrete, betrouwbare impactinformatie.
  - [x] Kennisbank bevat bronnen, FAQ en downloadbare hulpmiddelen.
  - [x] Nieuws, projecten en een actiepad zijn aanwezig.
  - [x] Contactformulier valideert invoer en blokkeert honeypot-spam.
  - [x] Zelfzorgquiz werkt zonder medische diagnose.
  - [x] Over ons, contact, transparantie, AVG/GDPR en cookie-informatie zijn vindbaar.
  - [x] WCAG 2.1 AA, toetsenbordnavigatie en responsive gedrag zijn gecontroleerd.
  - [x] Alle interactieve onderdelen zijn zonder muis getest met Tab, Shift+Tab, Enter, Space en Escape waar van toepassing, inclusief contactformulier en quiz.
  - [x] Formuliervelden, foutmeldingen en statusmeldingen zijn met een screenreader gecontroleerd.
  - [x] Er is een handmatige toegankelijkheidscontrole uitgevoerd naast automatische Playwright- en axe-tests.
  - [x] Playwright-tests en CI zijn geslaagd.
- [x] Controleer de publicatievoorwaarden uit [`opgave/next-steps.md`](./opgave/next-steps.md), inclusief auteursrecht, bronbetrouwbaarheid, toestemming, privacy, disclaimer en onderhoud.
- [x] Een peerreview door een medestudent was optioneel. De einddocumentatie is gecontroleerd en wordt via een Pull Request met CI-checks opgeleverd.

## Definition of Done

Een feature is pas klaar wanneer:

- de checkboxen van de feature zijn afgewerkt;
- de functionaliteit op mobiel en desktop gecontroleerd is;
- toetsenbordbediening, focus en begrijpelijke foutmeldingen gecontroleerd zijn;
- alle interactieve onderdelen zonder muis werken en de focusvolgorde, focusindicatoren, toetsenbordacties en screenreader-statussen handmatig zijn gecontroleerd;
- bronvermelding, privacy en rechten passend zijn geregeld;
- lint en build slagen en relevante Playwright-tests slagen;
- een Pull Request is aangemaakt en de vereiste checks zijn geslaagd;
- de roadmap en README de werkelijke status weergeven.
