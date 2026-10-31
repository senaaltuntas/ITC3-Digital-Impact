type Source = {
  label: string
  href: string
}

const externalLinkClass =
  'font-semibold text-[#2F6F57] underline decoration-[#7FB089] underline-offset-4 transition hover:text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2'

export function StudentHelpSection() {
  return (
    <section
      aria-labelledby="student-help-title"
      className="rounded-lg bg-[#2F6F57] px-5 py-10 text-white sm:px-8 sm:py-12"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#DCEFD9]">Een volgende stap</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl" id="student-help-title">
        Hulp zoeken als student
      </h2>
      <div className="mt-5 max-w-3xl space-y-4 leading-7 text-white/90">
        <p>
          Je hoeft niet te wachten tot klachten heel groot worden. Praat met je huisarts of neem contact op met de
          studentenvoorzieningen of studentenbegeleiding van je eigen hogeschool of universiteit.
        </p>
        <p>
          Een concreet Belgisch voorbeeld is{' '}
          <a
            className="font-semibold text-[#DCEFD9] underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            href="https://thomasmore.be/nl/bij-ons-studeren/studentenvoorzieningen/maak-een-afspraak-met-stuvo"
            rel="noopener noreferrer"
            target="_blank"
          >
            STUVO van Thomas More
            <span className="sr-only"> (opent in een nieuw tabblad)</span>
          </a>
          . Op de officiële website staat dat studenten er gratis en vertrouwelijke begeleidingsgesprekken kunnen
          krijgen, onder andere via de campussen Geel, Lier, Turnhout en Vorselaar.
        </p>
        <p>
          MindBloom is niet alleen voor studenten van Thomas More. Zit je ergens anders op school? Vraag dan bij jouw
          eigen onderwijsinstelling welke studentenbegeleiding er beschikbaar is.
        </p>
      </div>
    </section>
  )
}

export function SourcesSection({sources}: {sources: Source[]}) {
  return (
    <section aria-labelledby="sources-title" className="border-t border-[#7FB089]/50 pt-8">
      <h2 className="text-xl font-semibold text-[#1F2937]" id="sources-title">
        Geraadpleegde bronnen
      </h2>
      <p className="mt-3 text-sm leading-6 text-[#1F2937]/75">
        Geraadpleegd op 28 oktober 2026. MindBloom schrijft de informatie zelf en vervangt geen persoonlijk medisch
        advies.
      </p>
      <ul className="mt-4 space-y-3 text-sm leading-6">
        {sources.map((source) => (
          <li key={source.href}>
            <a className={externalLinkClass} href={source.href} rel="noopener noreferrer" target="_blank">
              {source.label}
              <span className="sr-only"> (opent in een nieuw tabblad)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
