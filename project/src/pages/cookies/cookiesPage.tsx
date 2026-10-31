import {useDocumentTitle} from '@/hooks/useDocumentTitle'

function CookiesPage() {
  useDocumentTitle('Cookieverklaring')

  return (
    <article className="space-y-12 sm:space-y-16">
      {/* Introductie */}
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">
          Juridisch · cookies
        </p>

        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">
          Cookieverklaring
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">
          Bij MindBloom respecteren we jouw privacy. Hier lees je of onze
          website cookies gebruikt, waarvoor ze dienen en hoe je
          browsergegevens kunt beheren.
        </p>
      </header>

      {/* 01 - Cookies en opslag */}
      <section
        aria-labelledby="cookies-used-title"
        className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">
            01 · Wat gebruiken we?
          </p>

          <h2
            className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]"
            id="cookies-used-title"
          >
            Geen optionele trackers in de applicatie
          </h2>
        </div>

        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            De React-applicatie gebruikt geen cookies, localStorage of
            andere browseropslag voor quizantwoorden, voorkeuren,
            analytics of marketing.
          </p>

          <p>
            De quiz gebruikt tijdelijke React-state. Die verdwijnt
            wanneer de pagina wordt verlaten of opnieuw geladen.
          </p>
        </div>
      </section>

      {/* 02 - Hosting en formulieren */}
      <section
        aria-labelledby="cookies-netlify-title"
        className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">
          02 · Hosting en formulieren
        </p>

        <h2
          className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]"
          id="cookies-netlify-title"
        >
          Technisch noodzakelijke verwerking
        </h2>

        <div className="mt-5 max-w-3xl space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            Wanneer MindBloom via Netlify wordt gepubliceerd, verwerkt
            Netlify technische gegevens om de website beschikbaar te maken
            en het contactformulier te ondersteunen. Netlify biedt ook
            spambescherming voor formulierinzendingen.
            Welke cookies of vergelijkbare technieken daarbij daadwerkelijk
            worden gebruikt en hoelang deze gegevens worden bewaard,
            controleren we vóór de publieke ingebruikname.
          </p>

          <p>
            Er is geen marketing- of analysetracking toegevoegd.
            Omdat er momenteel geen optionele cookies worden geplaatst,
            is in deze applicatie geen cookiebanner of voorkeurencentrum
            gebouwd.
          </p>
        </div>
      </section>

      {/* 03 - Cookiebeheer */}
      <section aria-labelledby="cookies-manage-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">
          03 · Beheer
        </p>

        <h2
          className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]"
          id="cookies-manage-title"
        >
          Jouw browserinstellingen
        </h2>

        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          Je kunt cookies en andere opgeslagen websitegegevens beheren
          of verwijderen via de privacyinstellingen van je browser.
          Sommige strikt noodzakelijke technieken kunnen nodig zijn
          om een website goed te laten werken.
        </p>
      </section>
    </article>
  )
}

export default CookiesPage
