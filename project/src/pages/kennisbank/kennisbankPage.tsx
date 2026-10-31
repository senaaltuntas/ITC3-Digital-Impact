import {useState, useEffect} from 'react'
import {Link, useLocation} from 'react-router'
import {StudentHelpSection} from '@/components/TopicPageParts'
import {useDocumentTitle} from '@/hooks/useDocumentTitle'

type Category = 'Alles' | 'Stress' | 'Angst' | 'Ademhaling' | 'Slaap' | 'Zelfzorg'

type Article = {
  category: Exclude<Category, 'Alles'>
  title: string
  intro: string
  points: string[]
  link?: {label: string; to: string}
  source: {label: string; href: string}
}

const categories: Category[] = ['Alles', 'Stress', 'Angst', 'Ademhaling', 'Slaap', 'Zelfzorg']

const articles: Article[] = [
  {
    category: 'Stress',
    title: 'Stress herkennen en ermee omgaan',
    intro: 'Stress is een normale reactie op druk of een uitdaging. Het wordt belangrijk om stil te staan bij je herstel wanneer spanning lang blijft duren.',
    points: [
      'Let op signalen zoals gespannen spieren, sneller ademen, prikkelbaarheid, piekeren of moeite met concentreren.',
      'Maak de eerstvolgende stap kleiner: kies één taak, plan een korte pauze en noteer wat vandaag echt nodig is.',
      'Praat met iemand die je vertrouwt als de druk blijft oplopen. Hulp vragen is een vorm van goed voor jezelf zorgen.',
    ],
    link: {label: 'Lees de uitgebreide pagina Stress & Angst', to: '/stress-angst'},
    source: {
      label: 'Thuisarts.nl – Ik heb al heel lang stress',
      href: 'https://www.thuisarts.nl/stress/ik-heb-al-heel-lang-stress',
    },
  },
  {
    category: 'Angst',
    title: 'Angst en piekeren begrijpen',
    intro: 'Angst kan je waarschuwen voor gevaar, maar soms blijft je alarmsysteem actief terwijl er geen direct gevaar is. Piekergedachten kunnen dan veel ruimte innemen.',
    points: [
      'Schrijf een zorg op en vraag jezelf: is er nu een kleine actie die kan helpen, of kan ik dit pas later aanpakken?',
      'Breng je aandacht terug naar wat je ziet, hoort en voelt. Een rustig gesprek kan helpen om gedachten in perspectief te zetten.',
      'Vermijden kan op korte termijn rust geven, maar maakt de angst soms groter. Bespreek stapjes die haalbaar voelen met een professional.',
    ],
    link: {label: 'Meer uitleg over angst en signalen', to: '/stress-angst'},
    source: {
      label: 'Thuisarts.nl – Angst en paniek',
      href: 'https://www.thuisarts.nl/angst',
    },
  },
  {
    category: 'Ademhaling',
    title: 'Hyperventilatie en rustig ademhalen',
    intro: 'Bij hyperventilatie adem je sneller of dieper dan je lichaam op dat moment nodig heeft. Dat kan duizeligheid, tintelingen of benauwdheid geven en kan erg schrikken.',
    points: [
      'Ga comfortabel zitten of staan en laat je schouders zakken. Probeer niet extra diep in te ademen.',
      'Adem rustig in en laat je uitademing vanzelf iets langer worden. Forceer niets en houd je adem niet in.',
      'Stop wanneer je klachten erger worden. Nieuwe, hevige of onduidelijke klachten vragen om medisch advies. Adem niet in een papieren zak.',
    ],
    link: {label: 'Download de ademhalingskaart', to: '#hulpmiddelen'},
    source: {
      label: 'Thuisarts.nl – Ik adem te veel of verkeerd',
      href: 'https://www.thuisarts.nl/te-veel-of-verkeerd-ademen/ik-adem-te-veel-of-verkeerd',
    },
  },
  {
    category: 'Slaap',
    title: 'Beter slapen en slaapgewoonten',
    intro: 'Een enkele slechte nacht is normaal. Een vast ritme en rustige gewoonten kunnen helpen wanneer je vaker moeilijk inslaapt of wakker wordt.',
    points: [
      'Sta zoveel mogelijk rond hetzelfde uur op en ga naar bed wanneer je slaperig bent.',
      'Zoek overdag daglicht en beweging. Maak het laatste uur voor bed rustiger en beperk cafeïne in de uren ervoor.',
      'Lig je lang wakker? Sta dan even op voor iets rustigs en ga terug naar bed wanneer je weer slaperig bent.',
    ],
    link: {label: 'Lees de uitgebreide pagina Slaap & Herstel', to: '/slaap-herstel'},
    source: {
      label: 'Thuisarts.nl – Ik wil iets doen aan mijn slaapprobleem',
      href: 'https://www.thuisarts.nl/slaapproblemen/ik-wil-iets-doen-aan-mijn-slaapprobleem',
    },
  },
  {
    category: 'Zelfzorg',
    title: 'Zelfzorg tijdens drukke studieperiodes',
    intro: 'Zelfzorg hoeft geen groot project te zijn. Kleine keuzes voor pauze, eten, beweging en contact helpen om een drukke periode vol te houden.',
    points: [
      'Plan na een blok studeren een korte pauze zonder scherm. Drink water en eet iets dat je energie geeft.',
      'Beweeg op een manier die haalbaar is: wandel naar buiten, rek je uit of fiets een stukje.',
      'Vertel iemand dat het druk is en gebruik de studentenbegeleiding of STUVO wanneer je vastloopt.',
    ],
    link: {label: 'Probeer ook de zelfzorgquiz', to: '/zelfzorg-quiz'},
    source: {
      label: 'Thomas More – Studeren met begeleiding',
      href: 'https://thomasmore.be/nl/bij-ons-studeren/studentenvoorzieningen/studeren-met-begeleiding',
    },
  },
]

const faqs = [
  {
    question: 'Wat is het verschil tussen stress en angst?',
    answer: 'Stress ontstaat vaak door druk of een concrete uitdaging. Angst is een gevoel van dreiging of vrees, ook wanneer het gevaar niet duidelijk is. Ze kunnen tegelijk voorkomen. Alleen een professional kan onderzoeken wat er bij jou speelt.',
    highlight: 'Alleen een professional kan onderzoeken wat er bij jou speelt.',
    source: {
      label: 'Thuisarts – Stress',
      href: 'https://www.thuisarts.nl/stress/ik-heb-al-heel-lang-stress',
    },
  },
  {
    question: 'Wat kan ik doen als ik veel pieker?',
    answer: 'Schrijf je gedachten kort op en kies een vast moment om er later bij stil te staan. Kijk daarna of er één kleine actie mogelijk is. Praat met iemand die je vertrouwt als piekeren je slaap, studie of dagelijks leven blijft verstoren.',
    highlight: 'Praat met iemand die je vertrouwt',
    source: {
      label: 'Thuisarts – Stress en piekeren',
      href: 'https://www.thuisarts.nl/stress/ik-heb-al-heel-lang-stress',
    },
  },
  {
    question: 'Wat kan ik proberen als ik te snel ademhaal?',
    answer: 'Ga rustig zitten, laat je schouders zakken en probeer niet extra diep te ademen. Laat je uitademing vanzelf wat langer worden. Forceer niets en stop als je je slechter voelt. Bij nieuwe, hevige of onduidelijke klachten vraag je medisch advies.',
    highlight: 'Forceer niets en stop als je je slechter voelt.',
    source: {
      label: 'Thuisarts – Te snel ademhalen',
      href: 'https://www.thuisarts.nl/te-snel-ademen/ik-adem-te-snel',
    },
  },
  {
    question: 'Kan stress mijn slaap beïnvloeden?',
    answer: 'Ja, spanning en piekeren kunnen het moeilijker maken om in slaap te vallen of kunnen je wakker maken. Een vast opsta-uur, daglicht en een rustige avond kunnen helpen. Blijven de problemen aanhouden, bespreek ze dan met je huisarts.',
    highlight: 'Een vast opsta-uur, daglicht en een rustige avond kunnen helpen.',
    source: {
      label: 'Thuisarts – Beter slapen',
      href: 'https://www.thuisarts.nl/slaapproblemen/ik-wil-iets-doen-aan-mijn-slaapprobleem',
    },
  },
  {
    question: 'Wat kan ik doen als ik slecht slaap?',
    answer: 'Houd enkele dagen bij wanneer je slaapt, wakker wordt en hoe je je overdag voelt. Sta zo veel mogelijk op een vast uur op en maak je avond rustig. Neem contact op met je huisarts als slecht slapen blijft duren of je dagelijks leven sterk beïnvloedt.',
    highlight: 'Neem contact op met je huisarts',
    source: {
      label: 'Thuisarts – Slaapadviezen',
      href: 'https://www.thuisarts.nl/slaapproblemen/ik-wil-iets-doen-aan-mijn-slaapprobleem',
    },
  },
  {
    question: 'Wanneer is het verstandig om naar de huisarts te gaan?',
    answer: 'Maak een afspraak bij aanhoudende, ernstige of onduidelijke klachten, of wanneer je niet meer goed kunt studeren, werken, slapen of afspreken. Bij acute of levensbedreigende klachten bel je de hulpdiensten. Twijfel je, neem dan contact op met je huisarts.',
    highlight: 'Bij acute of levensbedreigende klachten bel je de hulpdiensten.',
    source: {
      label: 'Thuisarts – Paniekaanval en hulp zoeken',
      href: 'https://www.thuisarts.nl/paniekaanval/ik-heb-paniekaanval',
    },
  },
  {
    question: 'Waar kan ik als student terecht voor ondersteuning?',
    answer: 'Je kunt contact opnemen met je huisarts en met de studentenbegeleiding of STUVO van je eigen hogeschool of universiteit. Zij kunnen uitleggen welke begeleiding er beschikbaar is. Je hoeft niet te wachten tot het helemaal misgaat.',
    highlight: 'studentenbegeleiding of STUVO',
    source: {
      label: 'Thomas More – Studeren met begeleiding',
      href: 'https://thomasmore.be/nl/bij-ons-studeren/studentenvoorzieningen/studeren-met-begeleiding',
    },
  },
  {
    question: 'Is de zelfzorgquiz een medische test?',
    answer: 'Nee. De quiz is een korte uitnodiging om over je gewoonten na te denken. De uitkomst is geen diagnose en vervangt geen gesprek met een huisarts of hulpverlener.',
    highlight: 'De uitkomst is geen diagnose',
    source: {
      label: 'MindBloom – Zelfzorg & Quiz',
      href: '/zelfzorg-quiz',
    },
  },
]

const downloads = [
  {
    title: 'Ademhalingskaart',
    description: 'Een rustig stappenplan voor langzaam ademhalen, met duidelijke grenzen en waarschuwingen.',
    file: '/downloads/ademhalingskaart.html',
    format: 'HTML',
  },
  {
    title: 'Slaapdagboek',
    description: 'Een printbaar slaapdagboek om zeven dagen je slaap en energie bij te houden.',
    file: '/downloads/slaapdagboek.html',
    format: 'HTML',
  },
  {
    title: 'Zelfzorg-checklist',
    description: 'Een printvriendelijke checklist met haalbare acties voor een drukke studieperiode.',
    file: '/downloads/zelfzorg-checklist.txt',
    format: 'TXT',
  },
]


function KennisbankPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Alles')
  const location = useLocation()

  const visibleArticles = selectedCategory === 'Alles'
    ? articles
    : articles.filter((article) => article.category === selectedCategory)

  useDocumentTitle('Kennisbank')

  // Verplaats de focus naar de downloads bij hashnavigatie.
  useEffect(() => {
    if (location.hash !== '#hulpmiddelen') return

    const section = document.getElementById('hulpmiddelen')

    if (!section) return

    section.focus({preventScroll: true})
    section.scrollIntoView({
      behavior: 'instant',
      block: 'start',
    })
  }, [location.hash])

  return (
    <article className="space-y-12 sm:space-y-16">
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">Kennisbank · mentale gezondheid</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">
          Informatie om op jouw tempo te lezen
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">
          Vind heldere uitleg over stress, angst, ademhaling, slaap en zelfzorg. MindBloom biedt informatieve
          ondersteuning en praktische ideeën, maar stelt geen medische diagnoses.
        </p>
      </header>

      <section aria-labelledby="articles-title">
        <div className="flex flex-col gap-5 border-b border-[#7FB089]/50 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · Verkennen</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="articles-title">
              Artikelen en informatie
            </h2>
          </div>
          <p aria-live="polite" className="text-sm text-[#1F2937]/70">
            {visibleArticles.length} {visibleArticles.length === 1 ? 'onderdeel' : 'onderdelen'} zichtbaar
          </p>
        </div>

        <div aria-label="Filter artikelen op categorie" className="flex flex-wrap gap-2 py-6" role="group">
          {categories.map((category) => (
            <button
              aria-pressed={selectedCategory === category}
              className="rounded-lg border border-[#7FB089] px-4 py-2 text-sm font-semibold text-[#2F6F57] transition hover:bg-[#DCEFD9] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2 aria-pressed:bg-[#2F6F57] aria-pressed:text-white"
              key={category}
              onClick={() => setSelectedCategory(category)}
              type="button"
            >
              {category}
            </button>
          ))}
        </div>

        {visibleArticles.length > 0 ? (
          <div>
            {visibleArticles.map((article, index) => (        
            <article
             
className={`py-8 sm:py-10 ${
  index % 2 === 1
    ? 'rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 sm:px-8'
    : 'px-0'
}`}

              key={article.category}
            >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">{article.category}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#1F2937]">{article.title}</h3>
                <p className="mt-4 max-w-3xl leading-7 text-[#1F2937]/85">{article.intro}</p>
                <ul className="mt-5 grid w-full gap-6 leading-7 text-[#1F2937]/85 md:grid-cols-3 md:gap-8">
                  {article.points.map((point) => <li className="border-l-2 border-[#7FB089] pl-4" key={point}>{point}</li>)}
                </ul>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                  {article.link && (article.link.to.startsWith('#') ? (
                    <a className="font-semibold text-[#2F6F57] underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2" href={article.link.to}>{article.link.label}</a>
                  ) : (
                    <Link className="font-semibold text-[#2F6F57] underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2" to={article.link.to}>{article.link.label}</Link>
                  ))}
                  <a className="font-semibold text-[#2F6F57] underline decoration-[#7FB089] underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2" href={article.source.href} rel="noopener noreferrer" target="_blank">
                    Bron: {article.source.label}
                    <span className="sr-only"> (opent in een nieuw tabblad)</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-8 leading-7">
            Er zijn geen onderdelen gevonden voor deze categorie. Kies <button className="font-semibold text-[#2F6F57] underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#2F6F57]" onClick={() => setSelectedCategory('Alles')} type="button">Alles</button> om alle informatie te bekijken.
          </p>
        )}
      </section>

      <section aria-labelledby="faq-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">02 · Veel gevraagd</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="faq-title">Veelgestelde vragen</h2>
        <div className="mt-6 max-w-4xl divide-y divide-[#7FB089]/60 border-y border-[#7FB089]/60">
          {faqs.map((faq) => (
            <details className="group py-5" key={faq.question}>
              <summary className="cursor-pointer list-none pr-8 font-semibold text-[#1F2937] marker:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2F6F57] focus-visible:ring-offset-4">
                <span className="relative">{faq.question}<span aria-hidden="true" className="absolute -right-6 text-[#2F6F57] group-open:hidden">+</span><span aria-hidden="true" className="absolute -right-6 hidden text-[#2F6F57] group-open:inline">−</span></span>
              </summary>
              <p className="max-w-3xl pt-4 leading-7 text-[#1F2937]/85">
              {faq.highlight && faq.answer.includes(faq.highlight) ? (
                <>
                  {faq.answer.split(faq.highlight)[0]}
                  <strong className="font-semibold text-[#2F6F57]">
                    {faq.highlight}
                  </strong>
                  {faq.answer.split(faq.highlight)[1]}
                </>
              ) : (
                faq.answer
              )}
            </p>        
            {faq.source.href.startsWith('/') ? (
              <Link
                to={faq.source.href}
                className="mt-3 inline-block text-sm font-semibold text-[#2F6F57] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F57]"
              >
                Bron: {faq.source.label}
              </Link>
            ) : (
            <a
              href={faq.source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-[#2F6F57] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6F57]"
            >
              Bron: {faq.source.label}
              <span className="sr-only"> (opent in een nieuw tabblad)</span>
            </a>
            )}
            </details>
          ))}
        </div>
      </section>

        <section
          aria-labelledby="downloads-title"
          id="hulpmiddelen"
          tabIndex={-1}
          className="scroll-mt-24 focus:outline-none"
        >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">03 · Zelf aan de slag</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="downloads-title">Hulpmiddelen om te downloaden</h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          Download een bestand en gebruik het op een manier die bij jou past. De hulpmiddelen zijn informatief en geen
          medische behandeling. Ze zijn geraadpleegd op 29 oktober 2026.
        </p>
        <div className="mt-8 grid gap-5 border-t border-[#7FB089]/50 pt-8 md:grid-cols-3">
          {downloads.map((download) => (
            <article
              key={download.file}
              className="flex h-full flex-col rounded-lg border border-[#7FB089]/50 bg-white p-6 transition-colors duration-200 hover:border-[#2F6F57] hover:bg-[#F0F7EF] focus-within:border-[#2F6F57]"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">
                {download.format} · download
              </p>

              <h3 className="mt-3 text-xl font-semibold text-[#1F2937]">
                {download.title}
              </h3>

              <p className="mt-3 leading-7 text-[#1F2937]/80">
                {download.description}
              </p>

              <div className="mt-auto pt-6">
                <a
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2F6F57] px-4 py-3 text-center font-semibold text-white transition-colors hover:bg-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2"
                  download
                  href={download.file}
                >
                  Download {download.title.toLowerCase()}
                </a>

                <p className="mt-3 break-all text-xs text-[#1F2937]/65">
                  {download.file}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <StudentHelpSection />

      <section aria-labelledby="disclaimer-title" className="border-t border-[#7FB089]/50 pt-8">
        <h2 className="text-2xl font-semibold text-[#1F2937]" id="disclaimer-title">Een rustige volgende stap</h2>
        <div className="mt-4 max-w-3xl space-y-3 leading-7 text-[#1F2937]/85">
          <p>MindBloom biedt algemene informatie en praktische hulpmiddelen. De inhoud is geen medische diagnose of behandeling en vervangt geen professionele hulp.</p>
          <p>Heb je aanhoudende of ernstige klachten? Neem dan contact op met je huisarts. Studenten kunnen ook terecht bij de studentenbegeleiding of STUVO van hun eigen onderwijsinstelling.</p>
        </div>
      </section>

      <p className="border-t border-[#7FB089]/50 pt-6 text-sm leading-6 text-[#1F2937]/70">
        Bronnen geraadpleegd op 29 oktober 2026.{' '}
        <Link className="font-semibold text-[#2F6F57] underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#2F6F57]" to="/over-ons-contact">Lees meer over MindBloom en contact</Link>.
      </p>
    </article>
  )
}

export default KennisbankPage
