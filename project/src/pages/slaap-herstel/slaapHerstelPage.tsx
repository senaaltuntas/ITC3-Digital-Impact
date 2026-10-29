import {StudentHelpSection, SourcesSection} from '@/components/TopicPageParts'
import {useDocumentTitle} from '@/hooks/useDocumentTitle'

const sources = [
  {
    label: 'Thuisarts.nl – Ik slaap slecht. Wat kan het zijn?',
    href: 'https://www.thuisarts.nl/slaapproblemen/ik-heb-slaapproblemen',
  },
  {
    label: 'Thuisarts.nl – Ik wil beter slapen: slaapadviezen',
    href: 'https://www.thuisarts.nl/slaapproblemen/ik-wil-iets-doen-aan-mijn-slaapprobleem',
  },
  {
    label: 'Thomas More – Studeren met begeleiding',
    href: 'https://thomasmore.be/nl/bij-ons-studeren/studentenvoorzieningen/studeren-met-begeleiding',
  },
]

function SlaapHerstelPage() {
  useDocumentTitle('Slaap & Herstel')

  return (
    <article className="space-y-12 sm:space-y-16">
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">Thema · dagelijks ritme</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">
          Slaap &amp; herstel voor drukke dagen
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">
          Goede slaap gaat niet over elke nacht perfect slapen. Ontdek wat slaap ondersteunt, welke gewoontes kunnen
          helpen en wanneer het tijd is om steun te zoeken.
        </p>
      </header>

      <section aria-labelledby="why-sleep-title" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · Begrijpen</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="why-sleep-title">
            Waarom is slaap belangrijk?
          </h2>
        </div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            Tijdens je slaap krijgen je lichaam en hersenen tijd om te herstellen. Slaap helpt je om informatie te
            verwerken en je aandacht overdag beter vast te houden.
          </p>
          <p>
            Genoeg rust kan ook helpen bij je stemming en energie. Eén slechte nacht zegt weinig. Kijk liever naar hoe
            je je meestal voelt en functioneert overdag dan naar één cijfer of één nacht.
          </p>
        </div>
      </section>

      <section aria-labelledby="sleep-amount-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">02 · Jouw behoefte</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="sleep-amount-title">
          Hoeveel slaap heb je nodig?
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          De slaapbehoefte verschilt per persoon en verandert doorheen je leven. Volgens Thuisarts slapen de meeste
          volwassenen ongeveer 7 tot 9 uur per nacht, maar ook minder kan voor sommige volwassenen normaal zijn. Belangrijk
          is vooral of je je overdag voldoende uitgerust voelt en je gewone activiteiten kunt doen.
        </p>
      </section>

      <section aria-labelledby="causes-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">03 · Mogelijke oorzaken</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="causes-title">
          Waardoor slaap je soms slecht?
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          Slecht slapen kan verschillende oorzaken hebben. Soms start het na een drukke periode of een zorg, en soms
          blijft het bestaan door een patroon. Deze voorbeelden zijn niet de enige mogelijke verklaringen.
        </p>
        <div className="mt-8 grid gap-8 border-t border-[#7FB089]/50 pt-8 md:grid-cols-2 md:gap-x-14">
          <Cause title="Stress en piekeren">
            Een toets, geldzorgen, relaties of veel verantwoordelijkheden kunnen je hoofd actief houden wanneer je wilt
            slapen.
          </Cause>
          <Cause title="Onregelmatige tijden">
            Steeds wisselen van bedtijd, laat opstaan of lange dutjes kunnen je slaapritme verstoren.
          </Cause>
          <Cause title="Schermen en prikkels">
            Een scherm in de avond kan je wakker houden door licht en door wat je bekijkt of doet. Een drukke avond kan
            hetzelfde effect hebben.
          </Cause>
          <Cause title="Cafeïne en andere factoren">
            Koffie, energiedrank, cola en thee met cafeïne kunnen je slaap beïnvloeden. Ook lichamelijke klachten,
            medicatie of psychische klachten kunnen een rol spelen.
          </Cause>
        </div>
      </section>

      <section aria-labelledby="habits-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-8 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">04 · Uitproberen</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="habits-title">
          Betere slaapgewoonten
        </h2>
        <ul className="mt-6 grid gap-x-10 gap-y-5 leading-7 text-[#1F2937]/85 md:grid-cols-2">
          <li><strong className="text-[#2F6F57]">Houd een ritme aan.</strong> Sta zoveel mogelijk op een vergelijkbaar uur op en ga naar bed wanneer je slaperig bent.</li>
          <li><strong className="text-[#2F6F57]">Zoek daglicht.</strong> Ga overdag, liefst ook in de ochtend, naar buiten. Daglicht helpt je dag-nachtritme.</li>
          <li><strong className="text-[#2F6F57]">Beweeg overdag.</strong> Een wandeling of andere haalbare beweging kan helpen om spanning kwijt te raken.</li>
          <li><strong className="text-[#2F6F57]">Maak je avond rustiger.</strong> Leg telefoon, tablet of computer één à twee uur voor het slapen weg als dat lukt.</li>
          <li><strong className="text-[#2F6F57]">Let op cafeïne.</strong> Probeer in de zes uur voor je bedtijd geen koffie, energiedrank, cola of cafeïnehoudende thee te nemen.</li>
          <li><strong className="text-[#2F6F57]">Verwacht geen perfectie.</strong> Een terugval of korte nacht betekent niet dat je alles opnieuw moet beginnen.</li>
        </ul>
      </section>

      <section aria-labelledby="daytime-rest-title" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">05 · Overdag</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="daytime-rest-title">
            Rust en herstel overdag
          </h2>
        </div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            Tijdens een drukke studieperiode kan het voelen alsof je elke minuut moet gebruiken. Toch helpt een korte
            pauze je om spanning te laten zakken en je aandacht opnieuw te richten.
          </p>
          <p>
            Plan naast studietijd ook momenten zonder prestatiedoel: even buiten zijn, rustig eten, praten met iemand of
            iets doen waar je energie van krijgt. Rust nemen is geen tijdverlies. Het helpt je om het studeren vol te houden.
          </p>
        </div>
      </section>

      <section aria-labelledby="sleep-help-title" className="border-l-4 border-[#B45309] bg-[#FFF8ED] px-5 py-8 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#92400E]">Belangrijk</p>
        <h2 className="mt-3 text-2xl font-semibold text-[#1F2937]" id="sleep-help-title">
          Wanneer hulp zoeken?
        </h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#1F2937]/85">
          Neem contact op met je huisarts als je slaapproblemen aanhouden, je dagelijks leven moeilijker maken of je veel zorgen geven.
          Je huisarts kan samen met jou bekijken waarom je slecht slaapt. Zoek ook steun bij
          je studentenbegeleiding; je hoeft dit niet alleen uit te zoeken.
        </p>        
        <p className="mt-4 max-w-3xl leading-7 text-[#1F2937]/85">
          Gebruik geen slaapmiddelen, melatonine of supplementen op eigen initiatief als oplossing voor slecht slapen.{" "}
          <strong className="font-semibold text-[#92400E]">
            Bespreek vragen over middelen altijd met een arts of apotheker.
          </strong>
        </p>
      </section>

      <StudentHelpSection />
      <SourcesSection sources={sources} />
    </article>
  )
}

function Cause({children, title}: {children: string; title: string}) {
  return (
    <article>
      <h3 className="text-xl font-semibold text-[#2F6F57]">{title}</h3>
      <p className="mt-3 leading-7 text-[#1F2937]/85">{children}</p>
    </article>
  )
}

export default SlaapHerstelPage
