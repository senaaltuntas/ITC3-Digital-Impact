import {useEffect, useRef, useState} from 'react'
import type {FormEvent} from 'react'
import {Link, useLocation} from 'react-router'
import {useDocumentTitle} from '@/hooks/useDocumentTitle'

type ContactValues = {
  name: string
  email: string
  subject: string
  message: string
  botField: string
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>

const initialValues: ContactValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  botField: '',
}

const fieldLimits = {
  name: 100,
  email: 254,
  subject: 150,
  message: 3000,
}

const teamProfiles = [
  {
    name: 'Noor',
    role: 'Projectcoördinatie en communicatie',
    bio: 'Noor houdt de planning bij, stemt de onderdelen op elkaar af en vertaalt de doelen van MindBloom naar duidelijke teksten voor jongeren en studenten.',
    image: '/images/team/noor-avatar.png',
    imageAlt: 'Illustratieve avatar van Noor',
  },
  {
    name: 'Sam',
    role: 'Inhoud, onderzoek en broncontrole',
    bio: 'Sam zoekt betrouwbare informatie, controleert bronnen en helpt om uitleg over mentale gezondheid rustig, begrijpelijk en zonder diagnose te formuleren.',
    image: '/images/team/sam-avatar.png',
    imageAlt: 'Illustratieve avatar van Sam',
  },
  {
    name: 'Alex',
    role: 'Webontwikkeling en toegankelijkheid',
    bio: 'Alex bouwt de website, test de mobiele weergave en let op semantische HTML, toetsenbordbediening en voldoende kleurcontrast.',
    image: '/images/team/alex-avatar.png',
    imageAlt: 'Illustratieve avatar van Alex',
  },
]

const financialIncome = [
  ['Educatief startbudget', 3200],
  ['Fictieve projectfondsen', 1800],
  ['Voorbeeldbijdragen', 750],
] as const

const financialExpenses = [
  ['Inhoud en broncontrole', 1450],
  ['Hosting en techniek', 600],
  ['Toegankelijkheidstesten', 900],
  ['Communicatie en bereik', 850],
  ['Reserve voor onderhoud', 500],
] as const

const totalIncome = financialIncome.reduce((total, [, amount]) => total + amount, 0)
const totalExpenses = financialExpenses.reduce((total, [, amount]) => total + amount, 0)
const financialBalance = totalIncome - totalExpenses

function validate(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}
  const trimmedName = values.name.trim()
  const trimmedEmail = values.email.trim()
  const trimmedSubject = values.subject.trim()
  const trimmedMessage = values.message.trim()

  if (!trimmedName) errors.name = 'Vul je naam in.'
  else if (trimmedName.length > fieldLimits.name) errors.name = `Gebruik maximaal ${fieldLimits.name} tekens.`

  if (!trimmedEmail) errors.email = 'Vul je e-mailadres in.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) errors.email = 'Vul een geldig e-mailadres in.'
  else if (trimmedEmail.length > fieldLimits.email) errors.email = `Gebruik maximaal ${fieldLimits.email} tekens.`

  if (!trimmedSubject) errors.subject = 'Vul een onderwerp in.'
  else if (trimmedSubject.length > fieldLimits.subject) errors.subject = `Gebruik maximaal ${fieldLimits.subject} tekens.`

  if (!trimmedMessage) errors.message = 'Schrijf een bericht.'
  else if (trimmedMessage.length > fieldLimits.message) errors.message = `Gebruik maximaal ${fieldLimits.message} tekens.`

  return errors
}

function OverOnsContactPage() {
  useDocumentTitle('Over Ons & Contact')

  const location = useLocation()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error' | 'spam'>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const formHeadingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (location.hash !== '#contactformulier') return

    const timer = window.setTimeout(() => {
      formHeadingRef.current?.focus()
    }, 0)

    return () => window.clearTimeout(timer)
  }, [location.hash])

  function updateField(field: keyof ContactValues, value: string) {
    setValues((current) => ({...current, [field]: value}))
    setErrors((current) => ({...current, [field]: undefined}))
    if (status !== 'idle') setStatus('idle')
  }

  function focusFirstError(nextErrors: ContactErrors) {
    const firstInvalidField = (['name', 'email', 'subject', 'message'] as const).find((field) => nextErrors[field])
    if (firstInvalidField) {
      document.getElementById(firstInvalidField)?.focus()
    }
  }

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      focusFirstError(nextErrors)
      return
    }

    if (values.botField.trim()) {
      setStatus('spam')
      return
    }

    setStatus('sending')

    try {
      const formData = new FormData(event.currentTarget)
      const encoded = new URLSearchParams()
      formData.forEach((value, key) => encoded.append(key, String(value)))

      const response = await fetch('/', {
        body: encoded.toString(),
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        method: 'POST',
      })

      if (!response.ok) throw new Error('Contactformulier kon niet worden verzonden.')

      setValues(initialValues)
      setErrors({})
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <article className="space-y-12 sm:space-y-16">
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">MindBloom · onderwijsproject</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">
          Over MindBloom en contact
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">
          MindBloom is een educatief schoolproject in ontwikkeling over mentale gezondheid bij jongeren en studenten.
          We maken informatie begrijpelijker en helpen bezoekers een passende volgende stap te vinden.
        </p>
      </header>

      <section aria-labelledby="about-title" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · Wie we zijn</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="about-title">
            Informatie die dichtbij voelt
          </h2>
        </div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            MindBloom is gemaakt in het kader van een opleiding. Het project richt zich op jongeren en studenten die
            betrouwbare, rustige uitleg zoeken over stress, angst, slaap, herstel en zelfzorg.
          </p>
          <p>
            Het doel is educatief: moeilijke onderwerpen begrijpelijk maken, betrouwbare bronnen aanwijzen en
            gesprekken over hulp zoeken laagdrempeliger maken. MindBloom is geen officiële zorginstelling, hulporganisatie
            of geregistreerde onderneming.
          </p>
        </div>
      </section>

      
      <section
        aria-labelledby="team-title"
        className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">
          02 · Ons voorbeeldteam
        </p>
        <h2
          className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]"
          id="team-title"
        >
          Drie rollen, één rustig platform
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          Deze voorbeelden tonen hoe rollen binnen een project als MindBloom
          verdeeld kunnen zijn. De avatars zijn illustratief en stellen geen
          echte medewerkers voor.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {teamProfiles.map((profile) => (
            <article
              className="flex h-full flex-col rounded-lg border border-[#7FB089]/30 bg-white p-6 shadow-sm transition-colors duration-200 hover:border-[#2F6F57] hover:bg-[#FAFCF9]"
              key={profile.role}
            >
              <img
                alt={profile.imageAlt}
                className="mx-auto h-40 w-40 max-w-full rounded-full object-cover ring-2 ring-[#7FB089]/30"
                src={profile.image}
                width={160}
                height={160}
              />

              <h3 className="mt-6 text-center text-2xl font-semibold text-[#1F2937]">
                {profile.name}
              </h3>

              <p className="mt-2 min-h-14 text-center font-semibold leading-7 text-[#2F6F57]">
                {profile.role}
              </p>

              <p className="mt-5 leading-7 text-[#1F2937]/85">
                {profile.bio}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="roles-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">03 · Rollen en grenzen</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="roles-title">
          Eerlijk over wat MindBloom wel en niet doet
        </h2>
        <div className="mt-6 grid gap-8 leading-7 text-[#1F2937]/85 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">Wel</h3>
            <p className="mt-3">We schrijven educatieve teksten, verwijzen naar bronnen en bouwen toegankelijke hulpmiddelen voor studenten.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[#2F6F57]">Niet</h3>
            <p className="mt-3">We stellen geen diagnose, bieden geen behandeling en zijn geen spoeddienst. Deel daarom geen medische dossiers via het contactformulier.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-info-title">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">04 · Organisatiegegevens</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="contact-info-title">
          Duidelijk over contact en registratie
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          Deze drie kaarten behandelen de gevraagde organisatiegegevens met voorbeeldinformatie voor de
          onderwijsopdracht. Zo blijft zichtbaar wat een echte maatschappelijke organisatie zou moeten publiceren,
          zonder dat fictieve gegevens als echt worden voorgesteld.
        </p>
        <dl className="mt-8 grid gap-5 sm:grid-cols-3">
          {/* Fysiek adres */}
          <div className="rounded-lg border border-[#7FB089]/50 bg-white p-5">
            <dt className="font-semibold text-[#2F6F57]">
              Fysiek adres
            </dt>

            <dd className="mt-2 leading-7 text-[#1F2937]/85">
              Thomas More Campus Geel
              <br />
              Kleinhoefstraat 4
              <br />
              2440 Geel

              <p className="mt-3 text-sm leading-6 text-[#1F2937]/70">
                Dit is alleen het campusadres in de onderwijscontext,
                niet het kantoor- of bezoekadres van MindBloom.
              </p>

              <a
                className="mt-2 inline-block text-sm font-semibold text-[#2F6F57] underline underline-offset-4 focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2"
                href="https://thomasmore.be/nl/campussen/studeren-geel"
                rel="noopener noreferrer"
                target="_blank"
              >
                Controleer het campusadres bij Thomas More
                <span className="sr-only">
                  {' '}(opent in een nieuw tabblad)
                </span>
              </a>
            </dd>
          </div>

          {/* E-mailadres */}
          <div className="rounded-lg border border-[#7FB089]/50 bg-white p-5">
            <dt className="font-semibold text-[#2F6F57]">
              E-mailadres
            </dt>

            <dd className="mt-2 break-words leading-7 text-[#1F2937]/85">
              info@mindbloom.example.com

              <p className="mt-3 text-sm leading-6 text-[#1F2937]/70">
                Fictief demonstratieadres; dit adres ontvangt geen berichten.
                Gebruik het contactformulier hieronder.
              </p>
            </dd>
          </div>

          {/* KBO-nummer */}
          <div className="rounded-lg border border-[#7FB089]/50 bg-white p-5">
            <dt className="font-semibold text-[#2F6F57]">
              KBO-nummer
            </dt>

            <dd className="mt-2 leading-7 text-[#1F2937]/85">
              0XXX.XXX.XXX

              <p className="mt-3 text-sm leading-6 text-[#1F2937]/70">
                Fictieve placeholder en geen geldig KBO-nummer.
                MindBloom is geen aparte geregistreerde onderneming.
              </p>
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="transparency-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">05 · Transparantie</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="transparency-title">
            Financieel voorbeeldjaaroverzicht 2026 – simulatie
          </h2>
        </div>
        <div className="mt-5 space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            Financiële transparantie maakt zichtbaar welke middelen een maatschappelijke organisatie ontvangt en hoe ze
            die inzet. Hieronder staat daarom een overzichtelijke simulatie voor deze onderwijsopdracht.
          </p>
          <p className="rounded-lg border border-[#7FB089]/50 bg-white px-4 py-4 text-sm leading-6">
            <strong className="text-[#2F6F57]">Let op:</strong> alle bedragen zijn gesimuleerd. Dit zijn geen echte
            inkomsten, uitgaven, donaties, impactcijfers, boekhouding of jaarrekening van MindBloom of Thomas More.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <caption className="mb-4 text-left text-base font-semibold text-[#1F2937]">Gesimuleerde inkomsten en uitgaven in euro</caption>
              <thead>
                <tr className="border-b-2 border-[#7FB089]">
                  <th className="px-3 py-3 font-semibold" scope="col">Categorie</th>
                  <th className="px-3 py-3 text-right font-semibold" scope="col">Bedrag</th>
                </tr>
              </thead>
              <tbody>
                <tr><th className="px-3 pt-4 text-left text-base font-semibold text-[#2F6F57]" colSpan={2} scope="rowgroup">Inkomsten</th></tr>
                {financialIncome.map(([label, amount]) => <tr className="border-b border-[#7FB089]/30" key={label}><td className="px-3 py-3">{label}</td><td className="px-3 py-3 text-right">€ {amount.toLocaleString('nl-BE')}</td></tr>)}
                <tr className="border-b-2 border-[#7FB089] font-semibold"><th className="px-3 py-3 text-left" scope="row">Totale inkomsten</th><td className="px-3 py-3 text-right">€ {totalIncome.toLocaleString('nl-BE')}</td></tr>
                <tr><th className="px-3 pt-6 text-left text-base font-semibold text-[#2F6F57]" colSpan={2} scope="rowgroup">Uitgaven</th></tr>
                {financialExpenses.map(([label, amount]) => <tr className="border-b border-[#7FB089]/30" key={label}><td className="px-3 py-3">{label}</td><td className="px-3 py-3 text-right">€ {amount.toLocaleString('nl-BE')}</td></tr>)}
                <tr className="border-b-2 border-[#7FB089] font-semibold"><th className="px-3 py-3 text-left" scope="row">Totale uitgaven</th><td className="px-3 py-3 text-right">€ {totalExpenses.toLocaleString('nl-BE')}</td></tr>
                <tr className="font-semibold text-[#2F6F57]"><th className="px-3 py-4 text-left" scope="row">Gesimuleerd saldo</th><td className="px-3 py-4 text-right">€ {financialBalance.toLocaleString('nl-BE')}</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            In dit hypothetische voorbeeld zou het saldo kunnen helpen om inhoud te onderhouden, toegankelijkheid te
            testen en informatie verder te verspreiden. Het bewijst geen echte werking of maatschappelijke impact.
          </p>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12" id="contactformulier">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">06 · Contact</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="contact-title" ref={formHeadingRef} tabIndex={-1}>
          Stuur een bericht
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          Heb je een vraag over het schoolproject of een suggestie voor de inhoud? Gebruik dit formulier. Deel geen
          medische informatie en gebruik het formulier niet voor spoed.
        </p>

        <form
          className="mt-8 max-w-3xl space-y-6"
          data-netlify="true"
          id="contact-form"
          method="POST"
          name="contact"
          netlify-honeypot="bot-field"
          noValidate
          onSubmit={submitForm}
          ref={formRef}
        >
          <input name="form-name" type="hidden" value="contact" />
          {/* Verborgen honeypotveld voor spambescherming */}
          <div className="hidden">
            <label htmlFor="bot-field">
              Laat dit veld leeg
            </label>

            <input
              id="bot-field"
              name="bot-field"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.botField}
              onChange={(event) =>
                updateField('botField', event.target.value)
              }
            />
          </div>

          {status === 'error' && (
            <p className="rounded-lg border-l-4 border-[#B45309] bg-[#FFF8ED] px-4 py-4 leading-7 text-[#1F2937]" role="alert">
              {Object.keys(errors).length > 0
                ? 'Controleer je invoer. Vul de verplichte velden correct in. Bij elk foutief veld staat een uitleg.'
                : 'Het verzenden is technisch niet gelukt. Je ingevulde gegevens zijn behouden; probeer het later opnieuw.'}
            </p>
          )}
          {status === 'spam' && (
            <p className="rounded-lg border-l-4 border-[#B45309] bg-[#FFF8ED] px-4 py-4 leading-7 text-[#1F2937]" role="alert">
              Het bericht kon niet worden verwerkt. Laat het formulier ongewijzigd en probeer het opnieuw.
            </p>
          )}
          {status === 'success' && (
            <p className="rounded-lg border-l-4 border-[#2F6F57] bg-[#DCEFD9] px-4 py-4 leading-7 text-[#1F2937]" role="status">
              Het bericht is aan de ingestelde formulierroute aangeboden. Op een lokale omgeving kan de ontvangst door
              Netlify nog niet worden bevestigd.
            </p>
          )}

          <div>
            <label className="font-semibold text-[#1F2937]" htmlFor="name">Naam <span aria-hidden="true">*</span></label>
            <input aria-describedby={errors.name ? 'name-error' : undefined} aria-invalid={Boolean(errors.name)} autoComplete="name" className="mt-2 block min-h-12 w-full rounded-lg border border-[#7FB089] bg-white px-4 py-3 text-[#1F2937] focus:border-[#2F6F57] focus:outline-none focus:ring-2 focus:ring-[#2F6F57]" id="name" maxLength={fieldLimits.name} name="name" onChange={(event) => updateField('name', event.target.value)} required value={values.name} />
            {errors.name && <p className="mt-2 text-sm text-[#92400E]" id="name-error">{errors.name}</p>}
          </div>
          <div>
            <label className="font-semibold text-[#1F2937]" htmlFor="email">E-mailadres <span aria-hidden="true">*</span></label>
            <input aria-describedby={errors.email ? 'email-error' : undefined} aria-invalid={Boolean(errors.email)} autoComplete="email" className="mt-2 block min-h-12 w-full rounded-lg border border-[#7FB089] bg-white px-4 py-3 text-[#1F2937] focus:border-[#2F6F57] focus:outline-none focus:ring-2 focus:ring-[#2F6F57]" id="email" maxLength={fieldLimits.email} name="email" onChange={(event) => updateField('email', event.target.value)} required type="email" value={values.email} />
            {errors.email && <p className="mt-2 text-sm text-[#92400E]" id="email-error">{errors.email}</p>}
          </div>
          <div>
            <label className="font-semibold text-[#1F2937]" htmlFor="subject">Onderwerp <span aria-hidden="true">*</span></label>
            <input aria-describedby={errors.subject ? 'subject-error' : undefined} aria-invalid={Boolean(errors.subject)} className="mt-2 block min-h-12 w-full rounded-lg border border-[#7FB089] bg-white px-4 py-3 text-[#1F2937] focus:border-[#2F6F57] focus:outline-none focus:ring-2 focus:ring-[#2F6F57]" id="subject" maxLength={fieldLimits.subject} name="subject" onChange={(event) => updateField('subject', event.target.value)} required value={values.subject} />
            {errors.subject && <p className="mt-2 text-sm text-[#92400E]" id="subject-error">{errors.subject}</p>}
          </div>
          <div>
            <label className="font-semibold text-[#1F2937]" htmlFor="message">Bericht <span aria-hidden="true">*</span></label>
            <textarea aria-describedby={errors.message ? 'message-error' : undefined} aria-invalid={Boolean(errors.message)} className="mt-2 block min-h-36 w-full rounded-lg border border-[#7FB089] bg-white px-4 py-3 text-[#1F2937] focus:border-[#2F6F57] focus:outline-none focus:ring-2 focus:ring-[#2F6F57]" id="message" maxLength={fieldLimits.message} name="message" onChange={(event) => updateField('message', event.target.value)} required value={values.message} />
            {errors.message && <p className="mt-2 text-sm text-[#92400E]" id="message-error">{errors.message}</p>}
          </div>
          <p className="text-sm leading-6 text-[#1F2937]/75">
            We gebruiken je naam, e-mailadres, onderwerp en bericht alleen om je vraag via de ingestelde formulierroute te behandelen.
            Lees ook de <Link className="font-semibold text-[#2F6F57] underline underline-offset-4" to="/privacy">privacyverklaring</Link>.
          </p>
          <button className="inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2F6F57] px-5 py-3 font-semibold text-white transition hover:bg-[#245943] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#7FB089]" disabled={status === 'sending'} type="submit">
            {status === 'sending' ? 'Bezig met verzenden…' : 'Bericht verzenden'}
          </button>
        </form>
      </section>

      <section aria-labelledby="urgent-help-title" className="border-l-4 border-[#B45309] bg-[#FFF8ED] px-5 py-8 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#92400E]">Belangrijk</p>
        <h2 className="mt-3 text-2xl font-semibold text-[#1F2937]" id="urgent-help-title">Geen spoedcontact</h2>
        <p className="mt-4 max-w-3xl leading-7 text-[#1F2937]/85">
          MindBloom leest geen berichten als spoeddienst en kan geen
          noodmeldingen behandelen. Neem bij aanhoudende of ernstige
          klachten contact op met je{' '}
          <strong className="font-semibold text-[#92400E]">
            huisarts of studentenbegeleiding/STUVO
          </strong>
          . Bel in België{' '}
          <strong className="font-semibold text-[#92400E]">
            112 bij een acute, levensbedreigende situatie.
          </strong>
        </p>
      </section>
    </article>
  )
}

export default OverOnsContactPage
