import {useDocumentTitle} from '@/hooks/useDocumentTitle'

function CookiesPage() {
  useDocumentTitle('Cookieverklaring')

  return (
    <article className="space-y-12 sm:space-y-16">
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">Juridisch · cookies</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">Cookieverklaring</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">Hier lees je welke browseropslag MindBloom zelf gebruikt en welke technische verwerking bij het hosten van de website en het verzenden van een contactbericht kan plaatsvinden.</p>
      </header>

      <section aria-labelledby="cookies-app" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · De website</p>
          <h2 id="cookies-app" className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]">Geen eigen marketingtrackers</h2>
        </div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>De MindBloom-applicatie plaatst zelf geen cookies of browseropslag voor advertenties, bezoekersanalyses of marketing. Er zijn geen externe marketing- of analysetools in de applicatie geïntegreerd.</p>
          <p>De zelfzorgquiz gebruikt tijdelijk React-state. Antwoorden verdwijnen bij het opnieuw laden of verlaten van de pagina en worden niet op een server bewaard door de quiz.</p>
        </div>
      </section>

      <section aria-labelledby="cookies-hosting" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">02 · Hosting</p>
        <h2 id="cookies-hosting" className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]">Netlify en technische gegevens</h2>
        <div className="mt-5 max-w-3xl space-y-5 leading-7 text-[#1F2937]/85">
          <p>MindBloom wordt gehost via Netlify. De hostingdienst verwerkt technische verzoekgegevens om de website te tonen. Contactberichten worden via Netlify Forms ontvangen en door Netlify op spam gecontroleerd.</p>
          <p>Cookies en vergelijkbare technieken van de hostingdienst staan los van eventuele browseropslag die de MindBloom-applicatie zelf zou toevoegen. Deze verklaring doet geen onbewezen uitspraak dat Netlify bij elk bezoek helemaal geen technische cookies gebruikt.</p>
          <p>MindBloom biedt geen eigen optionele analytics- of marketingcookies aan en toont daarom geen toestemmingsbanner voor zulke cookies. Als de hostingdienst een toestemmingplichtige techniek zou inzetten, valt die niet onder deze uitspraak over de eigen applicatie.</p>
        </div>
      </section>

      <section aria-labelledby="cookies-control">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">03 · Beheer</p>
        <h2 id="cookies-control" className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]">Cookies beheren</h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">Je kunt cookies en opgeslagen websitegegevens bekijken, blokkeren of verwijderen via de privacyinstellingen van je browser. Het blokkeren van strikt noodzakelijke technieken kan invloed hebben op de werking van bepaalde diensten.</p>
      </section>
    </article>
  )
}

export default CookiesPage
