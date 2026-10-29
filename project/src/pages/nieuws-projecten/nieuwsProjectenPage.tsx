import {Link} from 'react-router'
import {useDocumentTitle} from '@/hooks/useDocumentTitle'

type ExternalSource = {
  label: string
  href: string
}

type NewsItem = {
  label: string
  dateLabel: string
  dateTime: string
  title: string
  summary: string
  source: ExternalSource
}

type Project = {
  status: 'Beschikbaar op MindBloom' | 'In ontwikkeling' | 'Idee voor later'
  title: string
  description: string
  link?: {label: string; to: string}
}

const externalLinkClass =
  'font-semibold text-[#2F6F57] underline decoration-[#7FB089] underline-offset-4 transition hover:text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2'

const newsItems: NewsItem[] = [
  {
    label: 'Extern nieuws',
    dateLabel: 'Campagnedatum: 10 oktober 2026',
    dateTime: '2026-10-10',
    title: 'Wereld Mentale Gezondheidsdag vraagt ruimte voor ervaringskennis',
    summary:
      'De campagne van de Wereldgezondheidsorganisatie (WHO) roept op om mensen met eigen ervaring met mentale gezondheidsproblemen serieus te betrekken. Hun kennis kan helpen om ondersteuning beter te laten aansluiten.',
    source: {
      label: 'WHO – World Mental Health Day 2026 (opent in nieuw tabblad)',
      href: 'https://www.who.int/en/campaigns/world-mental-health-day/2026',
    },
  },
]

const projects: Project[] = [
  {
    status: 'Beschikbaar op MindBloom',
    title: 'Kennisbank en themapagina’s',
    description:
      'De Kennisbank, Stress & Angst en Slaap & Herstel bieden begrijpelijke achtergrondinformatie, praktische ideeën en verwijzingen naar betrouwbare bronnen. Dit is informatieve ondersteuning, geen bewezen behandeling.',
    link: {label: 'Bekijk de Kennisbank', to: '/kennisbank'},
  },
  {
    status: 'Beschikbaar op MindBloom',
    title: 'Downloadbare hulpmiddelen',
    description:
      'Bezoekers kunnen een ademhalingskaart, slaapdagboek en zelfzorg-checklist downloaden. De bestanden zijn bedoeld als eenvoudige hulpmiddelen voor eigen gebruik.',
    link: {label: 'Bekijk de hulpmiddelen', to: '/kennisbank#hulpmiddelen'},
  },
  {
    status: 'In ontwikkeling',
    title: 'Zelfzorgquiz',
    description:
      'We werken aan een korte quiz die jongeren uitnodigt om over hun gewoonten na te denken. De quiz wordt geen medische test en stelt geen diagnose.',
    link: {label: 'Bekijk de huidige projectpagina', to: '/zelfzorg-quiz'},
  },
  {
    status: 'Idee voor later',
    title: 'Samen leren van jongeren en studenten',
    description:
      'Een mogelijk vervolg is om feedback van jongeren, studenten en onderwijsbegeleiders te verzamelen. Dit is nog geen bestaand onderzoek, programma of partnerschap.',
  },
]

type Action = {
  title: string
  audience: string
  description: string
  nextStep: string
}

const actions: Action[] = [
  {
    title: 'Interesse in toekomstig vrijwilligerswerk',
    audience: 'Voor studenten en andere geïnteresseerden die later willen helpen.',
    description:
      'MindBloom heeft momenteel geen officieel vrijwilligersprogramma en geen openstaande functies. Je kunt wel laten weten welke bijdrage je interessant lijkt.',
    nextStep: 'Ga naar Over ons & Contact en kies daar het contactpad zodra dit beschikbaar is.',
  },
  {
    title: 'Een idee of samenwerking delen',
    audience: 'Voor studenten, onderwijsinstellingen en geïnteresseerden.',
    description:
      'Heb je een suggestie voor begrijpelijke informatie, een hulpmiddel of een manier om jongeren beter te bereiken? We bekijken ideeën als onderdeel van dit schoolproject.',
    nextStep: 'Gebruik de bestaande contactpagina. Dit is een uitnodiging tot contact, geen bestaand partnerschap.',
  },
]

function ExternalLink({source}: {source: ExternalSource}) {
  return (
    <a className={externalLinkClass} href={source.href} rel="noopener noreferrer" target="_blank">
      {source.label}
    </a>
  )
}

function NieuwsProjectenPage() {
  useDocumentTitle('Nieuws & Projecten')

  return (
    <article className="space-y-12 sm:space-y-16">
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">
          Nieuws &amp; projecten · MindBloom
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">
          Wat er speelt en waar we aan werken
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">
          Lees gecontroleerde actualiteit over mentale gezondheid en ontdek welke onderdelen van MindBloom al
          beschikbaar zijn. MindBloom is een schoolproject in ontwikkeling, geen bestaande hulporganisatie.
        </p>
      </header>

      <section aria-labelledby="news-title">
        <div className="border-b border-[#7FB089]/50 pb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · Actualiteit</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="news-title">
            Nieuws &amp; actualiteit
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#1F2937]/85">
            We nemen alleen berichten op waarvan de datum en bron controleerbaar zijn. Het nieuws hieronder gaat over
            een externe campagne en is geen activiteit van MindBloom.
          </p>
        </div>
        <div className="mt-8 space-y-6">
          {newsItems.map((item) => (
            <article
              className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-8 sm:px-8 sm:py-10"
              key={item.title}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">{item.label}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#1F2937]">{item.title}</h3>
              <time className="mt-4 block text-sm text-[#1F2937]/70" dateTime={item.dateTime}>
                {item.dateLabel}
              </time>
              <p className="mt-5 leading-7 text-[#1F2937]/85">{item.summary}</p>
              <p className="mt-6 text-sm">
                <ExternalLink source={item.source} />
              </p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-6 text-[#1F2937]/70">
          Bron gecontroleerd op 29 oktober 2026. De samenvatting is in eigen woorden geschreven.
        </p>
      </section>

      <section aria-labelledby="projects-title">
        <div className="border-b border-[#7FB089]/50 pb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">02 · Transparant over de status</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="projects-title">
            Projecten &amp; initiatieven
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-[#1F2937]/85">
            Deze statuslabels maken duidelijk wat je vandaag kunt gebruiken en wat nog een plan is. We claimen geen
            aantallen, resultaten, evenementen of partnerschappen die niet bestaan.
          </p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex h-full flex-col rounded-lg border border-[#7FB089]/50 bg-white p-6 transition-colors duration-200 hover:border-[#2F6F57] hover:bg-[#F0F7EF] focus-within:border-[#2F6F57]"
          >
            <p className="self-start rounded-lg bg-[#DCEFD9] px-3 py-1 text-sm font-semibold text-[#2F6F57]">
              {project.status}
            </p>

            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[#1F2937]">
              {project.title}
            </h3>

            <p className="mt-4 leading-7 text-[#1F2937]/85">
              {project.description}
            </p>

            {project.link && (
              <div className="mt-auto pt-6">
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2F6F57] px-4 py-3 text-center font-semibold text-white transition-colors hover:bg-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2"
                to={project.link.to}
                onClick={() => {
                  if (project.link?.to === '/kennisbank#hulpmiddelen') {
                    setTimeout(() => {
                      document.getElementById('hulpmiddelen')?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start',
                      })
                    }, 100)
                  }
                }}
              >
                {project.link.label}
              </Link>
              </div>
            )}
          </article>
        ))}
      </div>
      </section>

      <section
        aria-labelledby="action-title"
        className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-8 sm:py-12"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">03 · Samen bijdragen</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="action-title">
          Kom in actie op een manier die bij je past
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          MindBloom organiseert momenteel geen vrijwilligerswerk, inzamelacties of officiële samenwerkingen. Heb je
          interesse of een idee, dan kun je via de bestaande contactpagina een volgende stap zoeken.
        </p>
        <div className="mt-8 grid gap-8 border-t border-[#7FB089]/50 pt-8 md:grid-cols-2">
          {actions.map((action) => (
            <article key={action.title}>
              <h3 className="text-2xl font-semibold tracking-tight text-[#1F2937]">{action.title}</h3>
              <p className="mt-3 font-semibold text-[#2F6F57]">{action.audience}</p>
              <p className="mt-4 leading-7 text-[#1F2937]/85">{action.description}</p>
              <p className="mt-4 border-l-2 border-[#7FB089] pl-4 text-sm leading-6 text-[#1F2937]/80">
                <strong className="text-[#2F6F57]">Volgende stap:</strong> {action.nextStep}
              </p>
            </article>
          ))}
        </div>    
        <div className="mt-8 flex justify-center">
          <Link
            className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2F6F57] px-6 py-3 text-center font-semibold text-white transition-colors hover:bg-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2"
            to="/over-ons-contact"
          >
            Neem contact op over jouw idee of interesse
          </Link>
        </div>
      </section>

      <section aria-labelledby="reliability-title" className="border-t border-[#7FB089]/50 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-[#1F2937]" id="reliability-title">
          Betrouwbaar en eerlijk informeren
        </h2>
        <div className="mt-4 max-w-3xl space-y-4 leading-7 text-[#1F2937]/85">
          <p>
            MindBloom verzamelt begrijpelijke informatie en verwijst naar betrouwbare organisaties. De inhoud is geen
            diagnose, behandeling of vervanging van professionele hulp.
          </p>
          <p>
            Heb je aanhoudende of ernstige klachten? Neem contact op met je huisarts. Studenten kunnen ook terecht bij
            studentenbegeleiding of STUVO van hun eigen onderwijsinstelling.
          </p>
        </div>
      </section>

      <p className="border-t border-[#7FB089]/50 pt-6 text-sm leading-6 text-[#1F2937]/70">
        Projectstatus gecontroleerd op 29 oktober 2026. Vragen of suggesties?{' '}
        <Link
          className="font-semibold text-[#2F6F57] underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#2F6F57]"
          to="/over-ons-contact"
        >
          Ga naar Over ons &amp; Contact
        </Link>
        .
      </p>
    </article>
  )
}

export default NieuwsProjectenPage
