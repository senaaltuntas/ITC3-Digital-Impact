# MindBloom

## 1. Naam van de applicatie

**MindBloom**

## 2. Beschrijving, doelgroep en maatschappelijke betekenis

MindBloom is een rustig, responsief en toegankelijk educatief webplatform over
mentale gezondheid. De website richt zich op jongeren en studenten die
begrijpelijke informatie zoeken over stress, angst, hyperventilatie, slaap,
herstel en zelfzorg.

Mentale gezondheid kan invloed hebben op studeren, werken, slapen en contact
met anderen. MindBloom wil de eerste stap naar betrouwbare informatie
laagdrempeliger maken. De missie is om jongeren en studenten duidelijke,
betrouwbare en niet-veroordelende informatie te bieden, zodat zij woorden
kunnen geven aan wat ze ervaren en een passende volgende stap kunnen vinden.
De visie is een omgeving waarin jongeren eerder informatie zoeken, over mentale
gezondheid durven praten en hulp vragen wanneer dat nodig is.

MindBloom stelt geen medische diagnose en vervangt geen huisarts,
studentenbegeleiding of andere professionele hulp. Bij acute of ernstige
problemen moet iemand rechtstreeks passende professionele of spoedhulp
zoeken.

Dit is een onderwijsproject. MindBloom is geen officiële zorginstelling,
hulporganisatie of geregistreerde onderneming. De website is bedoeld voor
fictieve testgegevens en educatieve demonstratie.

## 3. Belangrijkste functionaliteiten

### Zeven hoofdpagina's

De applicatie gebruikt React Router en bevat deze zeven hoofdroutes:

1. **Home** (`/`) met de hero, missie, visie, impactinformatie en CTA's.
2. **Stress & Angst** (`/stress-angst`) met uitleg over stress, angst en
   hyperventilatie, zelfzorgtips, hulpverwijzingen en bronnen.
3. **Slaap & Herstel** (`/slaap-herstel`) met informatie over slaapgewoonten,
   herstel, zelfzorg en wanneer hulp zoeken verstandig is.
4. **Kennisbank** (`/kennisbank`) met informatiekaarten, categorieën, FAQ,
   bronverwijzingen en hulpmiddelen.
5. **Nieuws & Projecten** (`/nieuws-projecten`) met nieuws, projectupdates,
   projectstatussen, bronnen en een actiepad.
6. **Zelfzorg & Quiz** (`/zelfzorg-quiz`) met haalbare zelfzorgsuggesties en
   een niet-diagnostische quiz van acht vragen.
7. **Over Ons & Contact** (`/over-ons-contact`) met uitleg over het project,
   illustratieve teamprofielen, transparantie en het contactformulier.

Daarnaast zijn de juridische routes `/privacy` en `/cookies` beschikbaar. Een
onbekende route toont een eigen 404-pagina.

### Home, missie en impact

De homepage bevat een hero met de boodschap *“Ruimte om te begrijpen wat er in
je omgaat”*, een eigen CTA naar de onderwerpen en een CTA naar de quiz. De
missie en visie staan naast elkaar beschreven.

De impactsectie gebruikt controleerbare cijfers uit de BELHEALTH-enquête van
Sciensano: voor oktober 2025 wordt 17% met angstsymptomen en 16% met
depressieve symptomen bij deelnemers van 18 jaar en ouder vermeld. De website
legt uit dat dit vragenlijstresultaten en trends zijn, geen diagnoses, en dat
de enquête niet volledig representatief is voor de Belgische bevolking.
De bronlink staat op de homepage:
[Sciensano – BELHEALTH](https://www.gezondbelgie.be/nl/gezondheidstoestand/geestelijke-en-sociale-gezondheid/angst-en-depressie).

Deze cijfers zijn geen eigen impactresultaten van MindBloom. De website claimt
geen bewezen maatschappelijke impact zonder eigen metingen.

### Kennisbank en educatie

De kennisbank behandelt stress, angst, hyperventilatie, slaap en zelfzorg.
Informatie is scanbaar opgebouwd met koppen, korte teksten, filters en
toegankelijke FAQ-disclosures. Artikelen en antwoorden verwijzen naar
betrouwbare externe bronnen, waaronder Thuisarts.nl en
studentenbegeleiding van Thomas More.

De downloads zijn:

- een ademhalingskaart;
- een slaapdagboek;
- een zelfzorg-checklist.

De bestanden staan in [`project/public/downloads/`](./project/public/downloads/)
en worden rechtstreeks aangeboden met een duidelijke naam en beschrijving.

### Nieuws, projecten en actie

De pagina Nieuws & Projecten onderscheidt nieuws, projectupdates en plannen.
Berichten hebben een datum, status en bron. Het actieblok beschrijft manieren
om mee te denken, samen te werken of interesse te tonen. Het interessepad
verwijst naar het contactformulier. Externe links worden herkenbaar en veilig
geopend.

### Contactformulier en honeypot

Het contactformulier bevat gekoppelde labels, verplichte velden,
client-side-validatie, begrijpelijke foutmeldingen en statusmeldingen. Na een
ongeldige verzending gaat de focus naar het eerste foutieve veld. Het formulier
is volledig met het toetsenbord te bedienen.

Een verborgen `bot-field` werkt als honeypot. Een inzending waarbij dit veld
wordt ingevuld, wordt lokaal geblokkeerd. Geldige inzendingen worden via
Netlify Forms verwerkt. De statische formulierdefinitie staat in
[`project/public/__forms.html`](./project/public/__forms.html).

De live ontvangst is tijdens de ontwikkeling gecontroleerd nadat Netlify Form
Detection was ingeschakeld. Netlify Forms bewaart contactberichten volgens het
vastgelegde beleid uiterlijk 30 dagen. Testinzendingen worden handmatig na de
controle zo snel mogelijk verwijderd; er wordt geen automatisch
verwijdermechanisme geclaimd. De honeypot is getest en de succesmelding is
aangepast. Het formulier blijft een onderwijsdemonstratie voor fictieve
testgegevens. Er wordt geen volledige AVG-conformiteit voor echte
bezoekersgegevens geclaimd.

### Transparantie en juridische informatie

De pagina Over Ons & Contact legt uit dat MindBloom een studentenproject is.
De namen Noor, Sam en Alex, de avatars, het voorbeeldadres en het KBO-voorbeeld
zijn fictieve of illustratieve projectgegevens. Ze zijn geen echte
organisatiegegevens of bewezen impactgegevens. Het voorbeeldadres
`info@mindbloom.example.com` is geen bereikbaar privacycontactpunt.

De transparantiesectie bevat een educatief voorbeeld van inkomsten en
uitgaven. Dit is geen financiële verantwoording van een echte organisatie.

De [privacyverklaring](./project/src/pages/privacy/privacyPage.tsx) beschrijft
de verwerking via Netlify Forms, het doel van het formulier, de quizdata,
bewaring, rechten en de beperkingen van deze demonstratie. De
[cookieverklaring](./project/src/pages/cookies/cookiesPage.tsx) beschrijft dat
de applicatie zelf geen eigen marketing- of analytische trackers toevoegt en
dat quizantwoorden alleen tijdelijk in de browserstate staan.

De juridische teksten zijn geen vervanging voor juridisch advies. Voor echte
persoonsgegevens moeten onder andere de formele verwerkingsverantwoordelijke,
rechtsgrond, afspraken met dienstverleners en actuele privacyinformatie worden
vastgesteld.

### Zelfzorgquiz

De quiz bevat acht vragen over haalbare zelfzorg, slaap, stress, steun zoeken
en luisteren naar anderen. De gebruiker krijgt vraagstatus, voortgang,
antwoordfeedback, uitleg, score en een eindresultaat. Opnieuw beginnen zet de
quiz en score terug.

De quiz werkt met radiobuttons, pijltjestoetsen, Tab, Shift+Tab, Enter en
Space. De inhoud geeft geen diagnose, risicoscore of behandeladvies. De
quizgegevens blijven lokaal in de browser en worden niet naar een server
verzonden.

## 4. Installatie, lokaal gebruik en testen

De applicatie staat in [`project/`](./project/). Gebruik Node.js 22 en pnpm
10.16.1, zoals vastgelegd in [`project/package.json`](./project/package.json).

### Installeren en starten

Voer de commando's uit vanuit de projectmap:

```bash
cd project
pnpm install
pnpm dev
```

Open daarna de lokale Vite-URL die in de terminal verschijnt. De Playwright-
configuratie gebruikt voor tests automatisch
`http://127.0.0.1:4173`.

### Build en lint

```bash
cd project
pnpm lint
pnpm build
```

`pnpm lint` voert Oxlint uit. `pnpm build` voert eerst TypeScript-checks uit en
bouwt daarna de Vite-productieversie naar `project/dist`.

### Playwright en axe

Installeer Chromium eenmalig op een nieuwe machine:

```bash
cd project
pnpm exec playwright install chromium
```

Voer de volledige headless suite uit:

```bash
pnpm exec playwright test
```

De suite test navigatie, CTA's, mobiele navigatie, downloads, contactlinks,
formuliervalidatie, honeypotgedrag, formulierstatussen, de quiz en
toegankelijkheid. `@axe-core/playwright` voert automatische WCAG 2.1 A- en
AA-controles uit. De configuratie bevat twee projecten:

- `chromium-desktop`;
- `chromium-mobile` met een mobiele Chromium-deviceconfiguratie.

Gerichte tests:

```bash
pnpm exec playwright test tests/navigation.spec.ts
pnpm exec playwright test tests/form.spec.ts --project=chromium-mobile
pnpm exec playwright test tests/accessibility.spec.ts --project=chromium-desktop
pnpm exec playwright test tests/quiz.spec.ts
```

UI-mode:

```bash
pnpm exec playwright test --ui
```

Het HTML-rapport openen:

```bash
pnpm exec playwright show-report
```

Bij fouten bewaart Playwright screenshots, traces en video's in
`project/test-results/`. Het HTML-rapport staat in
`project/playwright-report/`.

De laatst geregistreerde volledige run bevatte 84 testgevallen: **82 geslaagd,
0 mislukt en 2 bewust overgeslagen**. De twee overgeslagen gevallen zijn
desktopgevallen die uitsluitend het mobiele menu testen. De actuele CI-run
blijft de definitieve controle wanneer code of testconfiguratie verandert.

### Automatische en handmatige toegankelijkheidstests

De automatische axe-tests controleren veel bekende WCAG-problemen in de
pagina's en interactieve toestanden. Daarnaast zijn documenttaal, titels,
landmarks, koppen, labels, focus, links, formulieren en quizstatussen
expliciet getest.

Automatische tests vervangen geen handmatige controle. De website is ook met
toetsenbord gecontroleerd op Tab, Shift+Tab, Enter, Space, Escape,
focusindicatoren, skip-link en focusherstel. Daarnaast is NVDA gebruikt om
navigatie, formulierlabels, validatiefouten, statusmeldingen en interactieve
onderdelen te controleren. Kleurcombinaties zijn handmatig gecontroleerd met
de [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).

## 5. Technologieën en tools

- React 19 en React DOM;
- TypeScript;
- Vite;
- Tailwind CSS 4;
- shadcn/ui en Base UI;
- React Router;
- React Compiler;
- Oxlint;
- pnpm;
- Playwright;
- `@axe-core/playwright`;
- Git en GitHub;
- GitHub Actions;
- Netlify en Netlify CLI;
- NVDA voor handmatige screenreadercontrole;
- WebAIM Contrast Checker voor contrastcontrole.

De CI-workflow staat in
[`.github/workflows/playwright.yml`](./.github/workflows/playwright.yml).
Netlify gebruikt [`netlify.toml`](./netlify.toml), met `project` als base
directory, `pnpm build` als buildcommando en `dist` als publish directory.
De SPA-fallback staat ook in
[`project/public/_redirects`](./project/public/_redirects).

## 6. Gebruikte AI-tools

Ik heb GitHub Copilot Agent in VS Code en ChatGPT gebruikt. Dit was mijn eerste
ervaring met GitHub Copilot Agent. ChatGPT bood ondersteuning bij planning,
codecontrole, testen, privacyteksten en documentatie. Ik heb AI niet als
vervanging voor controle gebruikt: ik heb voorstellen gelezen, aangepast en
zelf getest.

## 7. Waarvoor ik AI heb gebruikt

Ik gebruikte AI onder andere voor:

- analyse van de projectstructuur en de opdracht;
- het opstellen en verfijnen van de roadmap;
- voorstellen voor React-, TypeScript-, Tailwind- en configuratiecode;
- formuleringen voor Nederlandstalige interface- en informatieve teksten;
- voorstellen voor toegankelijke HTML, ARIA, focusbeheer en
  toetsenbordbediening;
- het opzetten van Playwright- en axe-tests;
- analyse van CI/CD, Netlify en de deploymentworkflow;
- het opsporen van fouten tijdens build-, lint- en testcontroles.

Ik controleerde bronlinks, toegankelijkheidsclaims, gegenereerde code en
functioneel gedrag zelf. De gratis gebruikslimiet van de AI-agent werd tijdens
de ontwikkeling soms bereikt. Kleine aanpassingen heb ik daarom ook zelf
uitgevoerd.

## 8. Problemen tijdens de ontwikkeling en oplossingen

### Een rustige en duidelijke layout vinden

Ik heb veel tijd besteed aan het zoeken naar een mooie, rustige en
professionele layout. Ik vond het soms moeilijk om een ontwerp te kiezen
waarmee ik tevreden was. Ik wilde de website aantrekkelijk maken, maar
duidelijkheid en toegankelijkheid bleven belangrijker. Daarom heb ik gekozen
voor een rustig groen palet, veel witruimte, duidelijke koppen en een
mobile-first layout.

### Voor het eerst werken met een AI-agent

Dit was de eerste keer dat ik GitHub Copilot Agent in VS Code gebruikte. Ik
moest een balans zoeken tussen gegenereerde code, mijn kennis uit Frontend
Frameworks en zelf wijzigingen uitvoeren. Door kleinere opdrachten te geven en
de voorstellen kritisch te controleren, leerde ik de agent gerichter te
gebruiken.

### TypeScript en de projectsetup

Mijn eerdere cursuskennis sloot niet volledig aan op de nieuwere configuratie.
Ik kende vooral de oudere combinatie van TypeScript en SWC. Ik heb mijn
cursusmateriaal opnieuw geraadpleegd en de projectbasis, scripts en
configuratie daarna zelf gecontroleerd.

### Skip-link en toetsenbordnavigatie

De skip-link en de focusvolgorde bij Tab en Shift+Tab waren niet meteen
duidelijk. Ik heb dit handmatig gecontroleerd en verbeterd. Daarna heb ik
Enter, Space, Escape, zichtbare focusindicatoren en focusherstel ook met
Playwright getest.

### WCAG-kleurcontrast

Ik wilde niet alleen op AI-advies vertrouwen voor WCAG 2.1 AA. Daarom heb ik
de kleurcombinaties zelf gecontroleerd met WebAIM Contrast Checker en waar
nodig contrasten aangepast.

### Bronnen en verdwenen links

Sommige voorgestelde bronnen of links van de AI-agent bestonden niet meer of
waren niet correct. Ik heb bronnen zelf gecontroleerd en onjuiste of
niet-beschikbare verwijzingen vervangen. Dat was extra belangrijk omdat de
website informatie over mentale gezondheid bevat.

### Screenreader leren gebruiken

NVDA gebruiken was in het begin ingewikkeld omdat ik er nog niet eerder mee
had gewerkt. Ik heb opgezocht hoe NVDA werkt en daarna navigatie,
formuliervelden, foutmeldingen, statusmeldingen en interactieve onderdelen
handmatig getest.

### Netlify-deployment

Een rechtstreekse koppeling van de private schoolrepository met Netlify bleek
een betalende optie te vereisen. Ik wilde hiervoor geen abonnement nemen.
Daarom heb ik, met toestemming van de docente, GitHub Actions gebruikt als
CI/CD-oplossing. De workflow draait lint, build en Playwright en deployt alleen
na een geslaagde push naar `main`. De Netlify CLI gebruikt `NETLIFY_SITE_ID` en
`NETLIFY_AUTH_TOKEN` uit GitHub Secrets.

### Netlify Forms

Het contactformulier werkte in de applicatie, maar berichten verschenen eerst
niet in Netlify Forms omdat form detection niet actief was. Na het inschakelen
van form detection en een nieuwe deployment werd het formulier herkend. Ik heb
de echte ontvangst getest, de honeypot gecontroleerd, de succesmelding
aangepast en de testinzendingen verwijderd.

## 9. Moeilijkste onderdeel

Het moeilijkste onderdeel vond ik de combinatie van toegankelijkheid,
formuliergedrag en deployment. Een interface kan er goed uitzien, maar dat
betekent niet automatisch dat de focusvolgorde, screenreaderteksten,
validatiefouten en statusmeldingen goed werken. Ook moest het formulier lokaal
testbaar zijn zonder te doen alsof een lokale Vite-server Netlify Forms
volledig nabootst. Daarom heb ik lokale POST-responses in Playwright gemockt,
de live ontvangst apart gecontroleerd en beide situaties duidelijk uit elkaar
gehouden.

## 10. Zelf aangepaste en gecontroleerde gegenereerde code

Ik heb gegenereerde voorstellen niet ongecontroleerd overgenomen. Ik heb zelf
onder andere:

- React-componenten en teksten aangepast aan de MindBloom-vormgeving;
- routes, CTA's, focusbeheer en de skip-link gecontroleerd;
- labels, ARIA-attributen, foutmeldingen en statusmeldingen verbeterd;
- de honeypot- en validatielogica gecontroleerd;
- quizvragen, feedback, score- en resetlogica nagekeken;
- bronlinks gecontroleerd en onjuiste links vervangen;
- kleurcontrasten handmatig gecontroleerd;
- Playwright-selectors en testflows aangepast wanneer de werkelijke interface
  daarom vroeg;
- de GitHub Actions-workflow, Netlify-configuratie en SPA-fallback getest;
- lint, TypeScript-build, productiebuild en Playwright uitgevoerd.

## 11. Wat ik met meer tijd zou verbeteren

Met meer tijd zou ik de inhoud en toegankelijkheid nog verder laten nakijken
door meerdere echte gebruikers, waaronder mensen die dagelijks een
screenreader gebruiken. Ik zou ook de broncontrole en actualiteit periodiek
blijven herhalen, omdat externe gezondheidsinformatie en links kunnen
veranderen.

Daarnaast zou ik vóór gebruik buiten de onderwijsopdracht de formele privacy-
en verwerkingsafspraken laten vastleggen, echte organisatiegegevens alleen
met toestemming publiceren en een uitgebreider onderhoudsproces maken voor
updates, security en formulierbeheer. De quiz en kennisbank kunnen later met
meer inhoud worden uitgebreid, maar alleen na nieuwe inhoudelijke,
toegankelijkheids- en gebruikerstests.

## GitHub-workflow, branches en oplevering

Ik heb per feature op een eigen branch gewerkt. De gebruikte branches zijn:

- `feature/project-setup`;
- `feature/mindbloom-foundation`;
- `feature/homepage`;
- `feature/mental-health-topics`;
- `feature/knowledge-base`;
- `feature/news-projects-action`;
- `feature/self-care-quiz`;
- `feature/about-contact-transparency`;
- `feature/accessibility-quality`;
- `feature/playwright-tests`;
- `feature/ci-cd-deployment`;
- `feature/contact-form-success-message`;
- `feature/privacy-finalization`;
- `feature/project-documentation`.

De repositorygeschiedenis bevat gemergede Pull Requests **#1 tot en met #13**
voor de featurefasen. Ik beschrijf hier geen peer-reviewgoedkeuringen die ik
niet kan aantonen. Rechtstreeks committen naar `main` was niet de werkwijze.
Branch protection kon door beperkte rechten in de schoolrepository niet
worden ingesteld; de docente heeft bevestigd dat dit voor deze opdracht geen
probleem is.

GitHub Actions draait bij Pull Requests naar `main` en pushes naar `main`.
Lint, build en de twee Playwright-projecten moeten slagen. Alleen na een
geslaagde push naar `main` wordt de bestaande `project/dist` zonder tweede
build met de Netlify CLI naar de productie-site gestuurd.

Live website:
[mindbloom-studenten.netlify.app](https://mindbloom-studenten.netlify.app/)

## Bronnen, auteursrecht en verantwoordelijkheid

De website gebruikt bronverwijzingen bij inhoud over mentale gezondheid. De
belangrijkste broncategorieën zijn Sciensano/BELHEALTH, Thuisarts.nl,
studentenbegeleiding van Thomas More, de Belgische
Gegevensbeschermingsautoriteit, Your Europe en de WHO-link op de
nieuwspagina. Bronnen worden in de applicatie bij de relevante inhoud
getoond; links kunnen na verloop van tijd veranderen en moeten daarom
opnieuw worden gecontroleerd.

Het project bevat geen gekopieerde teamfoto's van echte personen. De
teamavatars zijn illustratief. De hero-afbeelding, het logo en de overige
lokale assets worden als projectassets gebruikt en mogen buiten deze opdracht
alleen opnieuw worden gepubliceerd wanneer de herkomst en rechten daarvoor
duidelijk zijn. Gebruik bij een volgende publicatie uitsluitend eigen,
AI-gegenereerde of correct gelicentieerde afbeeldingen en teksten.

De website bevat onderaan een onderwijsproject-disclaimer. De eigenaar van
het project blijft na de schoolopdracht verantwoordelijk voor hostingkosten,
domeinregistratie, onderhoud, actualiteit, privacy, security en het tijdig
offline halen van de website. Fictieve namen, avatars, financiële cijfers,
adressen, e-mailadressen en KBO-gegevens mogen niet als echte
organisatiegegevens worden gebruikt.
