import {StudentHelpSection, SourcesSection} from '@/components/TopicPageParts'
import {useDocumentTitle} from '@/hooks/useDocumentTitle'

const sources = [
  {
    label: 'Thuisarts.nl – Ik adem te snel of verkeerd',
    href: 'https://www.thuisarts.nl/te-veel-of-verkeerd-ademen/ik-adem-te-veel-of-verkeerd',
  },
  {
    label: 'Huisarts.nl – Hyperventilatie',
    href: 'https://www.huisarts.nl/ziekte-en-klachten/hyperventilatie/',
  },
  {
    label: 'Thomas More – Maak een afspraak met Stuvo',
    href: 'https://thomasmore.be/nl/bij-ons-studeren/studentenvoorzieningen/maak-een-afspraak-met-stuvo',
  },
]

function StressAngstPage() {
  useDocumentTitle('Stress & Angst')

  return (
    <article className="space-y-12 sm:space-y-16">
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">Thema · mentale gezondheid</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">
          Stress &amp; angst begrijpen, stap voor stap
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">
          Spanning kan zich op veel manieren laten voelen. Deze pagina helpt je om signalen te herkennen en geeft
          rustige, haalbare ideeën voor een volgende stap. Het is algemene informatie, geen diagnose.
        </p>
      </header>

      <section aria-labelledby="stress-title" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · Begrijpen</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="stress-title">
            Wat is stress?
          </h2>
        </div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            Stress is een normale reactie van je lichaam en je gedachten op een uitdaging, druk of gevaar. Je lichaam
            maakt zich klaar om snel te reageren. Je hart kan sneller slaan, je spieren spannen zich aan en je bent
            extra alert.
          </p>
          <p>
            Een beetje stress kan helpen om te studeren of iets af te werken. Stress wordt lastiger wanneer de spanning
            lang blijft duren, je weinig kunt herstellen of je dagelijkse leven eronder lijdt. Dan kunnen rust, steun en
            hulp van een huisarts of andere hulpverlener nodig zijn.
          </p>
        </div>
      </section>

      <section aria-labelledby="anxiety-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-8 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">02 · Ervaren</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="anxiety-title">
          Wat is angst?
        </h2>
        <div className="mt-5 grid gap-8 leading-7 text-[#1F2937]/85 md:grid-cols-2 md:gap-12">
          <p>
            Angst is een gevoel van onrust of vrees. Het waarschuwt je voor iets dat mogelijk gevaarlijk of spannend
            is. Ook als het gevaar niet meteen zichtbaar is, kan je lichaam reageren met een snelle hartslag, spanning
            of de drang om weg te gaan.
          </p>
          <p>
            Gewone angst zakt meestal weer wanneer de situatie voorbij is. Aanhoudende angstklachten nemen veel ruimte
            in, blijven terugkomen of maken het moeilijk om te slapen, studeren, werken of af te spreken. Alleen een
            professional kan samen met jou onderzoeken wat er speelt.
          </p>
        </div>
      </section>

      <section aria-labelledby="signals-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">03 · Herkennen</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="signals-title">
          Hoe herken je signalen?
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          Iedereen reageert anders. Deze signalen kunnen bij stress of angst voorkomen, maar ook bij andere lichamelijke
          of mentale oorzaken. Een lijstje op zichzelf zegt dus niet wat er precies aan de hand is.
        </p>
        <div className="mt-8 grid gap-8 border-t border-[#7FB089]/50 pt-8 md:grid-cols-3 md:gap-10">
          <SignalList title="Lichamelijk" items={['sneller ademen of hartkloppingen', 'gespannen spieren of hoofdpijn', 'zweten, trillen of buikklachten']} />
          <SignalList title="Emotioneel" items={['onrust, prikkelbaarheid of verdriet', 'snel schrikken of je opgejaagd voelen', 'moeilijk kunnen ontspannen']} />
          <SignalList title="Mentaal" items={['veel piekeren of doemdenken', 'moeilijk focussen op school of werk', 'situaties vermijden uit angst']} />
        </div>
      </section>

      <section aria-labelledby="hyperventilation-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">04 · Ademhaling</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="hyperventilation-title">
          Wat is hyperventilatie?
        </h2>
        <div className="mt-5 max-w-3xl space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            Bij hyperventilatie adem je sneller of dieper dan je lichaam op dat moment nodig heeft. Dat kan gebeuren bij
            stress of angst, maar soms ook door een lichamelijke oorzaak. Je kunt je benauwd, duizelig of tintelend
            voelen, druk op de borst ervaren of hartkloppingen krijgen.
          </p>
          <p>
            Deze klachten kunnen erg schrikken. Je kunt niet zelf met zekerheid weten of je hyperventileert.
            Bij nieuwe, hevige of onduidelijke klachten is het verstandig om medisch advies te vragen.
          </p>
        </div>
      </section>

      <section aria-labelledby="breathing-title" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">05 · Probeer rustig</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="breathing-title">
            Een rustige ademhalingsoefening
          </h2>
        </div>
        <div className="space-y-6">
          <p className="leading-7 text-[#1F2937]/85">
            Zie dit als een mogelijke ondersteuning, niet als behandeling of gegarandeerde oplossing. Je hoeft geen
            perfecte ademhaling te vinden.
          </p>
          <ol className="space-y-5 border-l-2 border-[#7FB089] pl-6">
            <li><strong className="text-[#2F6F57]">Ga comfortabel zitten of staan.</strong> Zet je voeten neer en laat je schouders zakken.</li>
            <li><strong className="text-[#2F6F57]">Adem rustig in door je neus.</strong> Probeer bijvoorbeeld ongeveer drie tellen in te ademen, zonder te forceren.</li>
            <li><strong className="text-[#2F6F57]">Adem iets langer uit.</strong> Laat de lucht rustig wegstromen, bijvoorbeeld ongeveer vijf of zes tellen.</li>
            <li><strong className="text-[#2F6F57]">Herhaal op je eigen tempo.</strong> Houd je adem niet in als dat onprettig voelt en stop wanneer je je slechter voelt.</li>
          </ol>
          <p className="border-t border-[#7FB089]/50 pt-5 text-sm leading-6 text-[#1F2937]/75">
            Adem niet in een papieren zak. Dat kan gevaarlijk zijn wanneer je klachten een andere oorzaak hebben.
          </p>
        </div>
      </section>

      <section aria-labelledby="self-care-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-8 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">06 · Zelfzorg</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="self-care-title">
          Kleine stappen bij stress en angst
        </h2>
        <ul className="mt-6 grid gap-x-10 gap-y-4 leading-7 text-[#1F2937]/85 md:grid-cols-2">
          <li>Plan korte pauzes, zeker tijdens blokken of examens.</li>
          <li>Beweeg regelmatig: een wandeling telt ook mee.</li>
          <li>Vertel iemand die je vertrouwt hoe het met je gaat.</li>
          <li>Maak je planning haalbaar en kies wat vandaag echt nodig is.</li>
          <li>Probeer slaap, maaltijden en ontspanning niet telkens op te offeren.</li>
          <li>Wees mild voor jezelf: herstellen gaat niet altijd in een rechte lijn.</li>
        </ul>
      </section>

      <section aria-labelledby="help-title" className="border-l-4 border-[#B45309] bg-[#FFF8ED] px-5 py-8 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#92400E]">Belangrijk</p>
        <h2 className="mt-3 text-2xl font-semibold text-[#1F2937]" id="help-title">
          Wanneer zoek je hulp?
        </h2>
        <div className="mt-4 space-y-4 leading-7 text-[#1F2937]/85">
          <p>
            Maak een afspraak met je huisarts als klachten blijven terugkomen, je dagelijkse leven beperken of je veel
            zorgen geven. Als student kun je ook bij je studentenbegeleiding terecht.
          </p>
          <p>
          Neem bij ernstige benauwdheid, aanhoudende druk of pijn op de borst, flauwvallen of andere ernstige klachten
          meteen contact op met een arts of de huisartsenwachtpost. Ga er niet zomaar van uit dat het hyperventilatie
          is.{" "}
          <strong className="font-semibold text-[#92400E]">
            Bel in België 112 bij een ernstige, acute noodsituatie.
          </strong>
        </p>
        </div>
      </section>

      <StudentHelpSection />
      <SourcesSection sources={sources} />
    </article>
  )
}

function SignalList({items, title}: {items: string[]; title: string}) {
  return (
    <div>
      <h3 className="text-xl font-semibold text-[#2F6F57]">{title}</h3>
      <ul className="mt-4 space-y-3 leading-7 text-[#1F2937]/85">
        {items.map((item) => <li key={item} className="before:mr-2 before:text-[#2F6F57] before:content-['❧']">{item}</li>)}
      </ul>
    </div>
  )
}

export default StressAngstPage
