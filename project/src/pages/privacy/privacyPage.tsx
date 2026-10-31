import {useDocumentTitle} from '@/hooks/useDocumentTitle'
import {Link} from 'react-router'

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
          MindBloom is een educatief schoolproject over mentale gezondheid. Deze verklaring beschrijft de gegevensverwerking die daadwerkelijk bij het bezoeken van de website en het gebruiken van het contactformulier plaatsvindt.
        </p>
      </header>

      <section aria-labelledby="privacy-owner" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · Organisatie</p>
          <h2 id="privacy-owner" className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]">Over MindBloom</h2>
        </div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>MindBloom is een studentenproject, geen zelfstandige onderneming of zorginstelling. De getoonde teamnamen, het demonstratie-e-mailadres en het KBO-voorbeeld zijn fictief. Het vermelde campusadres is geen postadres van MindBloom.</p>
          <p>De website en het Netlify-project worden beheerd in het kader van de onderwijsopdracht. Het contactformulier is uitsluitend bedoeld voor vragen en testberichten over dit project, niet voor zorgvragen of medische gegevens.</p>
          <p>Deze projectinformatie identificeert op zichzelf geen formele AVG-verwerkingsverantwoordelijke. Het fictieve adres info@mindbloom.example.com is geen bereikbaar privacycontactpunt.</p>
        </div>
      </section>

      <section aria-labelledby="privacy-form" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">02 · Contactgegevens</p>
        <h2 id="privacy-form" className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]">Wat verwerkt het contactformulier?</h2>
        <ul className="mt-6 grid gap-4 leading-7 text-[#1F2937]/85 sm:grid-cols-2">
          <li><strong className="text-[#2F6F57]">Naam en e-mailadres.</strong> Deze velden worden meegestuurd om een bericht te kunnen herkennen en eventueel beantwoorden.</li>
          <li><strong className="text-[#2F6F57]">Onderwerp en bericht.</strong> Deze velden bevatten de door jou ingevoerde vraag of suggestie. Verstuur geen medische of andere gevoelige informatie.</li>
          <li><strong className="text-[#2F6F57]">Spamcontrole.</strong> Een verborgen honeypotveld en de spamfilter van Netlify helpen ongewenste inzendingen te herkennen.</li>
          <li><strong className="text-[#2F6F57]">Quiz.</strong> Antwoorden blijven tijdelijk in het geheugen van de browser en worden niet via het contactformulier verzonden.</li>
        </ul>
      </section>

      <section aria-labelledby="privacy-handling">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">03 · Verwerking en opslag</p>
        <h2 id="privacy-handling" className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]">Hoe worden gegevens verwerkt?</h2>
        <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">Doel</h3>
            <p className="mt-3 leading-7 text-[#1F2937]/85">Ingezonden gegevens dienen om vragen en suggesties over het schoolproject te ontvangen, te beoordelen en eventueel te beantwoorden. MindBloom biedt geen medische begeleiding.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">Dienstverlener</h3>
            <p className="mt-3 leading-7 text-[#1F2937]/85">Netlify host de website en ontvangt contactberichten via Netlify Forms. De berichten zijn in het Forms-dashboard beschikbaar voor wie toegang heeft tot het Netlify-project. Netlify controleert inzendingen op spam.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">Bewaring</h3>
            <p className="mt-3 leading-7 text-[#1F2937]/85">
              Contactberichten worden via Netlify Forms opgeslagen en
              uiterlijk na 30 dagen handmatig verwijderd. Testinzendingen
              worden na de controle zo snel mogelijk verwijderd.
              Het formulier is uitsluitend bedoeld voor fictieve
              testgegevens binnen dit onderwijsproject.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">Rechtsgrond en beveiliging</h3>
            <p className="mt-3 leading-7 text-[#1F2937]/85">Voor de verwerking van echte bezoekersgegevens is een passende AVG-rechtsgrond en een vastgestelde verwerkingsverantwoordelijke vereist. De demonstratie van deze schoolopdracht vormt op zichzelf geen zelfstandige AVG-rechtsgrond. Deel daarom geen echte of gevoelige persoonsgegevens.</p>
          </div>
        </div>
        <p className="mt-8 border-t border-[#7FB089]/50 pt-6 leading-7 text-[#1F2937]/85">
          MindBloom heeft geen eigen analytische of marketingtrackers toegevoegd. Lees meer in de{' '}
          <Link to="/cookies" className="font-semibold text-[#2F6F57] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F57]">cookieverklaring</Link>.
        </p>
      </section>

      <section aria-labelledby="privacy-rights" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">04 · Rechten</p>
          <h2 id="privacy-rights" className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]">Jouw rechten</h2>
        </div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>De AVG geeft betrokkenen, afhankelijk van de situatie, rechten zoals inzage, verbetering, verwijdering, beperking, bezwaar en overdraagbaarheid. Je kunt ook een klacht indienen bij de Belgische Gegevensbeschermingsautoriteit.</p>
          <p>Voor een vraag over een eigen testinzending kun je het <Link to="/over-ons-contact#contactformulier" className="font-semibold text-[#2F6F57] underline underline-offset-4">contactformulier</Link> gebruiken. Vermeld geen gevoelige details. Het formulier is geen gegarandeerd of onafhankelijk kanaal voor formele privacyverzoeken.</p>
        </div>
      </section>

      <section aria-labelledby="privacy-sources" className="border-t border-[#7FB089]/50 pt-8">
        <h2 id="privacy-sources" className="text-xl font-semibold text-[#1F2937]">Meer informatie</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6">
          {sources.map((source) => (
            <li key={source.href}>
              <a href={source.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#2F6F57] underline decoration-[#7FB089] underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F57]">
                {source.label}<span className="sr-only"> (opent in een nieuw tabblad)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default PrivacyPage
