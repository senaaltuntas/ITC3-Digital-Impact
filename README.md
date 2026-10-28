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

Playwright en `@axe-core/playwright` zijn nog niet toegevoegd; deze staan gepland voor een latere fase.

## Installatie en lokaal starten

Vereisten: Node.js en pnpm.

```bash
cd project
pnpm install
pnpm dev
```

Open daarna de lokale URL die Vite toont.

## Controles

Voer vanuit `project/` de volgende commando's uit:

```bash
pnpm build
pnpm lint
```

De handmatige Fase 1-controle omvat de zeven routes, mobiele navigatie, Tab, Shift+Tab, Enter, Escape, de skip-link en een viewport van 320px. Playwright- en axe-controles volgen zodra die tooling in een volgende fase is toegevoegd.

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
- Playwright-, axe-, CI- en deploymentcontroles.
