import {useDocumentTitle} from '@/hooks/useDocumentTitle'
import { Link } from 'react-router'

const sources = [
  {label: 'Gegevensbeschermingsautoriteit', href: 'https://www.dataprotectionauthority.be/'},
  {label: 'Your Europe – gegevensbescherming en privacy', href: 'https://europa.eu/youreurope/citizens/consumers/internet-telecoms/data-protection-online-privacy/index_nl.htm'},
]

function PrivacyPage() {
  useDocumentTitle('Privacyverklaring')

  return (
    <article className="space-y-12 sm:space-y-16">
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">Juridisch · privacy</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">Privacyverklaring</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">
          Bij MindBloom vinden we privacy belangrijk. Hier lees je welke
          persoonsgegevens het contactformulier gebruikt, waarom deze
          nodig zijn en welke rechten je hebt.
        </p>
      </header>
      <section aria-labelledby="privacy-controller-title" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · Verantwoordelijkheid</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="privacy-controller-title">Wie verwerkt gegevens?</h2></div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85"><p>MindBloom is een schoolproject in ontwikkeling en geen geregistreerde onderneming. De fictieve teamprofielen op de contactpagina zijn rolillustraties voor de onderwijsopdracht en geen echte AVG-verwerkingsverantwoordelijken.</p><p>Er is nog geen officiële verantwoordelijke organisatie, privacycontactpersoon of functioneel e-mailadres vastgesteld. Vóór publieke ingebruikname moeten het projectteam en de betrokken onderwijsinstelling bevestigen wie juridisch verantwoordelijk is, welke grondslag geldt en hoe bezoekers hun rechten kunnen uitoefenen. Deze pagina doet daar geen onbewezen uitspraak over.</p></div>
      </section>
      <section aria-labelledby="privacy-data-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12"><p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">02 · Contactformulier</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="privacy-data-title">Welke gegevens kunnen worden gevraagd?</h2><ul className="mt-6 grid gap-4 leading-7 text-[#1F2937]/85 sm:grid-cols-2"><li><strong className="text-[#2F6F57]">Naam en e-mailadres.</strong> Nodig om een vraag te herkennen en eventueel te beantwoorden.</li><li><strong className="text-[#2F6F57]">Onderwerp en bericht.</strong> Nodig om de vraag te begrijpen. Deel geen medische informatie.</li><li><strong className="text-[#2F6F57]">Honeypotveld.</strong> Een verborgen veld voor spambescherming; gewone bezoekers vullen dit niet in.</li><li><strong className="text-[#2F6F57]">Geen quizopslag.</strong> Quizantwoorden worden niet in de browser of op een server opgeslagen door MindBloom.</li></ul></section>
      <section aria-labelledby="privacy-processing-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">
          03 · Verwerking
        </p>

        <h2
          className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]"
          id="privacy-processing-title"
        >
          Hoe gaan we met gegevens om?
        </h2>

        <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">
              Waarom verwerken we gegevens?
            </h3>
            <p className="mt-3 leading-7 text-[#1F2937]/85">
              We gebruiken de gegevens uit het contactformulier om vragen
              en suggesties over MindBloom te behandelen. We vragen alleen
              informatie die daarvoor nodig is.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">
              Wat is de rechtsgrond?
            </h3>
            <p className="mt-3 leading-7 text-[#1F2937]/85">
              De wettelijke grondslag voor het verwerken van
              contactberichten moet vóór publieke ingebruikname nog
              worden vastgesteld en hier worden vermeld.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">
              Hoelang bewaren we gegevens?
            </h3>
            <p className="mt-3 leading-7 text-[#1F2937]/85">
              De bewaartermijn voor contactberichten is nog niet
              vastgesteld. Vóór publieke ingebruikname moet een
              concrete termijn of een duidelijk bewaarbeleid worden
              bepaald en gepubliceerd.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">
              Wie verwerkt de gegevens?
            </h3>
            <p className="mt-3 leading-7 text-[#1F2937]/85">
              Het contactformulier is technisch voorbereid voor Netlify
              Forms. Na deployment kan Netlify de ingezonden gegevens
              verwerken. De verantwoordelijke organisatie, toegang,
              beveiliging, verwerkersafspraken en eventuele verwerking
              buiten de EER moeten vóór publiek gebruik worden
              gecontroleerd.
            </p>
          </div>
        </div>

        <p className="mt-8 border-t border-[#7FB089]/50 pt-6 leading-7 text-[#1F2937]/85">
          MindBloom heeft zelf geen analytics, marketingtrackers of
          cookies voor profilering aan de applicatie toegevoegd.
          Meer informatie hierover vind je in onze{' '}
          <Link
            className="font-semibold text-[#2F6F57] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F57]"
            to="/cookies"
          >
            cookieverklaring
          </Link>
          .
        </p>
      </section>
      <section aria-labelledby="privacy-rights-title" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16"><div><p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">04 · Jouw rechten</p><h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="privacy-rights-title">Rechten volgens de AVG</h2></div><div className="space-y-5 leading-7 text-[#1F2937]/85"><p>Afhankelijk van de concrete verwerking kunnen bezoekers rechten hebben op inzage, verbetering, wissing, beperking, bezwaar en overdraagbaarheid. De juiste contactroute moet nog worden bevestigd.</p><p>Het fictieve demonstratieadres info@mindbloom.example.com is geen privacycontactpunt en ontvangt geen berichten. Neem vóór publicatie contact op met de verantwoordelijke die op deze pagina moet worden ingevuld. Je kunt ook informatie raadplegen bij de Gegevensbeschermingsautoriteit.</p></div></section>
      <section
        aria-labelledby="privacy-sources-title"
        className="border-t border-[#7FB089]/50 pt-8"
      >
        <h2
          className="text-xl font-semibold text-[#1F2937]"
          id="privacy-sources-title"
        >
          Betrouwbare richtlijnen
        </h2>

        <ul className="mt-4 space-y-3 text-sm leading-6">
          {sources.map((source) => (
            <li key={source.href}>
              <a
                className="font-semibold text-[#2F6F57] underline decoration-[#7FB089] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F57]"
                href={source.href}
                rel="noopener noreferrer"
                target="_blank"
              >
                {source.label}
                <span className="sr-only">
                  {' '}(opent in een nieuw tabblad)
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default PrivacyPage
