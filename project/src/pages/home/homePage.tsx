import {Link} from 'react-router'
import {useDocumentTitle} from '@/hooks/useDocumentTitle'

function HomePage() {
  useDocumentTitle('Home')

  return (
    <div className="space-y-16 sm:space-y-24">
      <section
        aria-labelledby="home-title"
        className="relative isolate min-h-[38rem] overflow-hidden max-[359px]:min-h-[34rem] sm:min-h-[42rem] lg:min-h-[46rem]"
      >
        <img
          alt=""
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center]"
          src="/mindbloom-hero.jpg"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#152b24]/90 via-[#1f4537]/65 to-[#1f4537]/15" />
        <div className="mx-auto flex min-h-[38rem] max-w-6xl items-end px-4 py-12 max-[359px]:min-h-[34rem] max-[359px]:py-10 sm:min-h-[42rem] sm:px-6 sm:py-16 lg:min-h-[46rem] lg:items-center lg:py-20">
          <div className="max-w-2xl text-white">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#DCEFD9] max-[359px]:mb-3">MindBloom</p>
            <h1 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-tight max-[359px]:text-3xl sm:text-5xl lg:text-6xl" id="home-title">
              Ruimte om te begrijpen wat er in je omgaat.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/90 max-[359px]:mt-4 max-[359px]:text-base max-[359px]:leading-7 sm:text-xl">
              Rustige, begrijpelijke informatie over mentale gezondheid voor jongeren en studenten. Ontdek wat bij je
              past en neem de tijd voor een volgende stap.
            </p>
            <div className="mt-8 flex flex-col gap-3 max-[359px]:mt-6 sm:flex-row sm:items-center">
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#DCEFD9] px-5 py-3 font-semibold text-[#1F2937] transition hover:bg-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#2F6F57] max-[359px]:w-full"
                to="/stress-angst"
              >
                Ontdek de onderwerpen
              </Link>
              <Link
                className="inline-flex min-h-12 items-center justify-center rounded-lg px-5 py-3 font-semibold text-white underline decoration-[#DCEFD9] underline-offset-4 transition hover:text-[#DCEFD9] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#2F6F57] max-[359px]:w-full"
                to="/zelfzorg-quiz"
              >
                Bekijk de zelfzorgquiz
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="mission-title" className="mx-auto max-w-6xl px-4">
        <div className="grid gap-10 border-y border-[#7FB089]/60 py-12 max-[359px]:gap-8 max-[359px]:py-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">Waar we voor staan</p>
            <h2 className="mt-3 max-w-sm text-3xl font-semibold leading-tight tracking-tight text-[#1F2937] max-[359px]:text-2xl sm:text-4xl" id="mission-title">
              Informatie die dichtbij voelt
            </h2>
          </div>
          <div className="grid gap-10 max-[359px]:gap-8 sm:grid-cols-2 sm:gap-12">
            <article>
              <h3 className="text-xl font-semibold text-[#2F6F57]">Onze missie</h3>
              <p className="mt-4 leading-7 text-[#1F2937]/85">
                We bieden jongeren en studenten begrijpelijke, betrouwbare en laagdrempelige informatie over mentale
                gezondheid. Zo wordt het makkelijker om woorden te geven aan wat je voelt en om een passende volgende
                stap te vinden.
              </p>
            </article>
            <article className="border-t border-[#7FB089]/60 pt-8 max-[359px]:pt-6 sm:border-t-0 sm:border-l sm:pl-10 sm:pt-0">
              <h3 className="text-xl font-semibold text-[#2F6F57]">Onze visie</h3>
              <p className="mt-4 leading-7 text-[#1F2937]/85">
                We zien een omgeving voor ons waarin jongeren eerder durven praten over mentale gezondheid, informatie
                zoeken en hulp vragen wanneer dat nodig is. Zonder oordeel, met ruimte voor ieders eigen tempo.
              </p>
            </article>
          </div>
        </div>
      </section>


      <section
        aria-labelledby="impact-title"
        className="relative mx-4 max-w-6xl rounded-xl bg-[#2F6F57] px-4 py-14 text-white max-[359px]:px-4 max-[359px]:py-9 sm:mx-auto sm:px-6 sm:py-16"
      >
        <div className="mx-auto max-w-4xl">
          {/* Titel bovenaan de volledige sectie */}
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#DCEFD9]">
            Onze richting
          </p>

          <h2
            id="impact-title"
            className="mt-3 text-3xl font-semibold leading-tight tracking-tight max-[359px]:text-2xl sm:text-4xl"
          >
            Impact begint met een betrouwbare eerste stap
          </h2>

          {/* Betrouwbare cijfers over mentale gezondheid */}
          <p className="mt-6 max-w-3xl text-lg leading-8 text-white/90 max-[359px]:text-base max-[359px]:leading-7">
            Mentale gezondheid blijft een belangrijk thema in België.
            Volgens de BELHEALTH-enquête van Sciensano kwamen angst- en
            depressieve symptomen in oktober 2025 regelmatig voor bij
            deelnemers van 18 jaar en ouder.
          </p>

          <dl className="mt-8 grid gap-6 border-y border-white/30 py-6 sm:grid-cols-2 sm:gap-10">
            <div>
              <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-[#DCEFD9]">
                Angst · oktober 2025
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-white">
                17%
                <span className="mt-2 block text-base font-normal text-white/85">
                  van de deelnemers van 18 jaar en ouder
                </span>
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold uppercase tracking-[0.12em] text-[#DCEFD9]">
                Depressie · oktober 2025
              </dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-white">
                16%
                <span className="mt-2 block text-base font-normal text-white/85">
                  van de deelnemers van 18 jaar en ouder
                </span>
              </dd>
            </div>
          </dl>

          {/* Uitleg bij de cijfers en bronvermelding */}
          <p className="mt-5 max-w-3xl text-sm leading-6 text-white/85">
            Deze percentages gaan over symptomen die met een vragenlijst
            werden vastgesteld, niet over medische diagnoses.
            De BELHEALTH-enquête toont trends, maar is niet volledig
            representatief voor de Belgische bevolking.
            De cijfers zijn gemeten in oktober 2025.
          </p>

          <a
            className="mt-4 inline-flex font-semibold text-[#DCEFD9] underline decoration-[#DCEFD9] underline-offset-4 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#2F6F57]"
            href="https://www.gezondbelgie.be/nl/gezondheidstoestand/geestelijke-en-sociale-gezondheid/angst-en-depressie"
            target="_blank"
            rel="noopener noreferrer"
          >
            Bron: Sciensano – BELHEALTH, oktober 2025
            <span className="sr-only"> (opent in een nieuw tabblad)</span>
          </a>

          {/* Uitleg over wat MindBloom biedt */}
          <div className="mt-10 border-t border-white/30 pt-8">
            <h3 className="text-xl font-semibold text-white">
              Wat je bij MindBloom vindt
            </h3>

            <p className="mt-3 leading-7 text-white/90">
              Bij MindBloom vind je begrijpelijke informatie over stress,
              angst, slaap en zelfzorg. In onze kennisbank lees je
              betrouwbare artikelen, ontdek je antwoorden op veelgestelde
              vragen en vind je praktische hulpmiddelen.
            </p>

            <p className="mt-3 leading-7 text-white/90">
              Met de interactieve zelfzorgquiz kun je op een laagdrempelige
              manier nadenken over je gewoontes en welzijn, zonder dat
              er een diagnose wordt gesteld.
            </p>
          </div>


          {/* Eigen doelstellingen van MindBloom */}
          <div className="mt-10 border-t border-white/30 pt-8">
            <h3 className="text-xl font-semibold text-white">
              Onze doelstellingen
            </h3>
            
            <p className="mt-3 max-w-3xl leading-7 text-white/90">
              Met MindBloom willen we mentale gezondheid bespreekbaar
              maken en betrouwbare informatie toegankelijk houden.
              Onze drie doelstellingen laten zien waar we voor staan.
              We presenteren geen eigen impactcijfers zolang die niet
              daadwerkelijk gemeten zijn.
            </p>

            <ol className="mt-8 grid gap-6 sm:grid-cols-3 sm:gap-8">
              <li className="border-t border-white/40 pt-4">
                <span className="text-sm font-semibold text-[#DCEFD9]">
                  01
                </span>
                <p className="mt-3 leading-7 text-white/90">
                  Betrouwbare informatie toegankelijk maken in duidelijke taal.
                </p>
              </li>

              <li className="border-t border-white/40 pt-4">
                <span className="text-sm font-semibold text-[#DCEFD9]">
                  02
                </span>
                <p className="mt-3 leading-7 text-white/90">
                  Zelfzorg en praten over mentale gezondheid bespreekbaar maken.
                </p>
              </li>

              <li className="border-t border-white/40 pt-4">
                <span className="text-sm font-semibold text-[#DCEFD9]">
                  03
                </span>
                <p className="mt-3 leading-7 text-white/90">
                  Bezoekers wijzen op passende professionele hulp wanneer dat nodig is.
                </p>
              </li>
            </ol>
          </div>
        </div>
      </section>


      <section aria-labelledby="help-title" className="mx-auto mt-10 max-w-6xl px-4 pb-12 max-[359px]:mt-10 max-[359px]:pb-8 sm:mt-0 sm:pb-16">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">Een belangrijke grens</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#1F2937] max-[359px]:text-xl sm:text-3xl" id="help-title">
            MindBloom is informatief en educatief
          </h2>
          <p className="mt-4 leading-7 text-[#1F2937]/85 max-[359px]:leading-6">
            De informatie op MindBloom is{" "}
            <strong className="font-semibold text-[#2F6F57]">
              geen medische diagnose, behandeling of vervanging van professionele hulp.
            </strong>{" "}
            Heb je <strong className="font-semibold">aanhoudende of ernstige klachten</strong>?
            Bespreek dit dan met je{" "}
            <strong className="font-semibold text-[#2F6F57]">
              huisarts of een andere passende professionele hulpverlener.
            </strong>
          </p>
        </div>
      </section>
    </div>
  )
}

export default HomePage
