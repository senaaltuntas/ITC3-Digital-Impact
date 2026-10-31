import {useEffect, useRef, useState} from 'react'
import {Link} from 'react-router'
import {useDocumentTitle} from '@/hooks/useDocumentTitle'

type QuizStatus = 'start' | 'question' | 'feedback' | 'result'

type QuizOption = {
  label: string
  feedback: string
}

type QuizQuestion = {
  question: string
  options: QuizOption[]
  correctAnswer: number
  explanation: string
}

const selfCareSuggestions = [
  {
    title: 'Pauzeer tijdens het studeren',
    text: 'Werk bijvoorbeeld 25 tot 50 minuten en neem daarna vijf tot tien minuten pauze. Sta op, drink water of kijk even naar buiten.',
  },
  {
    title: 'Maak slaap haalbaar',
    text: 'Sta zo veel mogelijk rond hetzelfde uur op. Maak het laatste uur voor bed rustig en verwacht geen perfecte nacht.',
  },
  {
    title: 'Beweeg en ga naar buiten',
    text: 'Een wandeling naar de winkel, fietsen naar de campus of even rekken telt ook. Kies iets dat bij jouw dag en mogelijkheden past.',
  },
  {
    title: 'Geef piekeren een plek',
    text: 'Schrijf een zorg op en kijk of er één kleine actie mogelijk is. Kan dat nu niet? Spreek een moment af om er later naar te kijken.',
  },
  {
    title: 'Houd contact',
    text: 'Stuur iemand een bericht, eet samen of vertel kort hoe het met je gaat. Contact hoeft geen lang gesprek te zijn.',
  },
  {
    title: 'Vraag steun',
    text: 'Praat met iemand die je vertrouwt, je huisarts of de studentenbegeleiding wanneer klachten blijven duren of je vastloopt.',
  },
]

const quizQuestions: QuizQuestion[] = [
  {
    question: 'Je hebt een drukke studieperiode. Wat is een haalbare eerste stap?',
    options: [
      {
        label: 'Alles overslaan en zo lang mogelijk blijven doorwerken.',
        feedback: 'Deze aanpak laat weinig ruimte voor herstel. Een korte pauze en een kleinere planning kunnen beter helpen.',
      },
      {
        label: 'Eén taak kiezen en een korte pauze inplannen.',
        feedback: 'Dit is een passende keuze, omdat je de volgende stap kleiner maakt en herstel meeneemt in je planning.',
      },
      {
        label: 'Wachten tot alle druk vanzelf verdwenen is.',
        feedback: 'Wachten geeft niet altijd ruimte. Een kleine concrete stap, zoals één taak kiezen, kan meer houvast geven.',
      },
    ],
    correctAnswer: 1,
    explanation: 'Een haalbare planning met korte pauzes helpt om studeren en herstel samen aandacht te geven.',
  },
  {
    question: 'Welke pauze past goed bij een lang blok studeren?',
    options: [
      {
        label: 'Even opstaan, water drinken en je ogen rust geven.',
        feedback: 'Dit is een passende keuze, omdat je lichaam en aandacht even kunnen herstellen zonder dat de pauze ingewikkeld wordt.',
      },
      {
        label: 'Tijdens de hele pauze doorwerken aan een andere taak.',
        feedback: 'Een andere aanpak kan hier beter helpen: laat je aandacht echt even los van studie of werk.',
      },
      {
        label: 'De pauze overslaan om sneller klaar te zijn.',
        feedback: 'Een pauze overslaan laat weinig ruimte voor herstel. Een korte onderbreking kan juist helpen om door te gaan.',
      },
    ],
    correctAnswer: 0,
    explanation: 'Een korte pauze hoeft niet groot te zijn. Even bewegen, drinken of naar buiten kijken kan al een onderbreking geven.',
  },
  {
    question: 'Wat kan een gezonde slaapgewoonte ondersteunen?',
    options: [
      {
        label: 'Elke dag op een heel ander tijdstip opstaan.',
        feedback: 'Een wisselend ritme kan onrust geven. Een ongeveer vast opsta-uur past vaak beter bij een regelmatig ritme.',
      },
      {
        label: 'Cafeïne blijven nemen tot vlak voor bedtijd.',
        feedback: 'Een andere aanpak kan hier beter helpen: let op cafeïne in de uren voor het slapen en maak je avond rustiger.',
      },
      {
        label: 'Zoveel mogelijk een vergelijkbaar opsta-uur aanhouden.',
        feedback: 'Dit is een passende keuze, omdat een regelmatig ritme kan helpen om je dag en nacht herkenbaarder te maken.',
      },
    ],
    correctAnswer: 2,
    explanation: 'Een regelmatig ritme, daglicht en een rustige avond zijn voorbeelden van slaapgewoonten die kunnen helpen.',
  },
  {
    question: 'Je merkt dat je veel piekert. Wat kun je proberen?',
    options: [
      {
        label: 'Elke gedachte meteen oplossen, ook midden in de nacht.',
        feedback: 'Een andere aanpak kan hier beter helpen: schrijf de zorg kort op en kijk later of een kleine actie mogelijk is.',
      },
      {
        label: 'De zorg opschrijven en een rustig moment kiezen om ernaar te kijken.',
        feedback: 'Dit is een passende keuze, omdat je de gedachte erkent zonder dat ze je hele moment hoeft over te nemen.',
      },
      {
        label: 'Niemand vertellen dat het moeilijk is.',
        feedback: 'Je hoeft piekeren niet alleen te dragen. Praten met iemand die je vertrouwt kan een helpende volgende stap zijn.',
      },
    ],
    correctAnswer: 1,
    explanation: 'Een zorg opschrijven en er later bewust naar kijken kan helpen om afstand te nemen. Contact zoeken mag ook.',
  },
  {
    question: 'Wanneer is ondersteuning vragen een goede stap?',
    options: [
      {
        label: 'Pas wanneer je helemaal niet meer kunt functioneren.',
        feedback: 'Je hoeft niet te wachten tot het heel ernstig wordt. Eerder steun vragen kan juist ruimte geven.',
      },
      {
        label: 'Alleen als iemand anders zegt dat het nodig is.',
        feedback: 'Jij mag zelf aangeven dat het moeilijk gaat. Je hoeft geen toestemming of bewijs te hebben om steun te vragen.',
      },
      {
        label: 'Wanneer klachten blijven duren of je vastloopt.',
        feedback: 'Dit is een passende keuze. Je kunt dan praten met iemand die je vertrouwt, je huisarts of studentenbegeleiding.',
      },
    ],
    correctAnswer: 2,
    explanation: 'Zelfzorg betekent niet dat je alles alleen moet oplossen. Hulp vragen is een waardevolle vorm van voor jezelf zorgen.',
  },
  {
    question: 'Een medestudent vertelt dat die veel stress heeft. Hoe reageer je passend?',
    options: [
      {
        label: 'Luisteren, vragen wat die nodig heeft en niet meteen oordelen.',
        feedback: 'Dit is een passende keuze, omdat je ruimte geeft en samen kunt kijken welke steun past.',
      },
      {
        label: 'Zeggen dat die zich gewoon moet ontspannen.',
        feedback: 'Een andere aanpak kan hier beter helpen. Erken dat het moeilijk is en luister zonder de ervaring kleiner te maken.',
      },
      {
        label: 'Het gesprek snel veranderen omdat je geen oplossing hebt.',
        feedback: 'Je hoeft geen oplossing te hebben om te luisteren. Aanwezig blijven en vragen wat kan helpen is vaak een betere stap.',
      },
    ],
    correctAnswer: 0,
    explanation: 'Je kunt luisteren en vragen wat iemand nodig heeft. Bij ernstige zorgen kun je samen professionele hulp zoeken.',
  },
  {
    question: 'Wat is een realistische manier om zelfzorg te plannen?',
    options: [
      {
        label: 'Elke dag een lange lijst met perfecte gewoonten uitvoeren.',
        feedback: 'Een andere aanpak kan beter vol te houden zijn: kies één kleine gewoonte die bij jouw dag past.',
      },
      {
        label: 'Eén kleine actie koppelen aan iets dat je al doet.',
        feedback: 'Dit is een passende keuze, omdat een kleine stap vaak makkelijker in een drukke dag past.',
      },
      {
        label: 'Zelfzorg alleen doen wanneer alles af is.',
        feedback: 'Herstel hoeft niet te wachten tot alles klaar is. Plan een klein moment tijdens je dag.',
      },
    ],
    correctAnswer: 1,
    explanation: 'Kleine stappen zijn waardevol. Niet iedereen heeft dezelfde tijd, energie of mogelijkheden, dus kies wat voor jou haalbaar is.',
  },
  {
    question: 'Waarom vervangt deze quiz geen professionele hulp?',
    options: [
      {
        label: 'Omdat een quiz niets kan zeggen over iemands mentale gezondheid.',
        feedback: 'Dit is een passende keuze. De quiz geeft informatie en zelfreflectie, maar geen diagnose of beoordeling.',
      },
      {
        label: 'Omdat alleen een hoge score belangrijk is.',
        feedback: 'De score is geen risicoscore en zegt niets over je welzijn. De quiz is bedoeld om iets te leren en na te denken.',
      },
      {
        label: 'Omdat je met een quiz altijd zelf de oplossing vindt.',
        feedback: 'Een andere aanpak kan beter helpen: bij aanhoudende of ernstige klachten is persoonlijk contact met hulp belangrijk.',
      },
    ],
    correctAnswer: 0,
    explanation: 'Een online quiz kan geen gesprek, onderzoek of persoonlijke begeleiding vervangen. Zoek steun wanneer dat nodig is.',
  },
]

const focusHeading = (element: HTMLHeadingElement | null) => {
  element?.focus()
}

function ZelfzorgQuizPage() {
  useDocumentTitle('Zelfzorg & Quiz')

  const [status, setStatus] = useState<QuizStatus>('start')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const question = quizQuestions[currentQuestion]
  const hasAnsweredCorrectly = selectedAnswer === question?.correctAnswer

  useEffect(() => {
    if (status !== 'start') {
      focusHeading(headingRef.current)
    }
  }, [currentQuestion, status])

  function startQuiz() {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setScore(0)
    setStatus('question')
  }

  function submitAnswer() {
    if (status !== 'question' || selectedAnswer === null) return

    if (selectedAnswer === question.correctAnswer) {
      setScore((currentScore) => currentScore + 1)
    }
    setStatus('feedback')
  }

  function showNextQuestion() {
    if (currentQuestion === quizQuestions.length - 1) {
      setStatus('result')
      return
    }

    setCurrentQuestion((current) => current + 1)
    setSelectedAnswer(null)
    setStatus('question')
  }

  return (
    <article className="space-y-12 sm:space-y-16">
      <header className="border-b border-[#7FB089]/60 pb-10 sm:pb-14">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#2F6F57]">Zelfzorg · kennis &amp; reflectie</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#1F2937] sm:text-6xl">
          Kleine stappen voor drukke dagen
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#1F2937]/80 sm:text-xl">
          Zelfzorg hoeft niet perfect of groot te zijn. Ontdek praktische ideeën en test je kennis met een korte quiz
          over zelfzorg en mentale gezondheid.
        </p>
      </header>

      <section aria-labelledby="self-care-title">
        <div className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">01 · Zelfzorg</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="self-care-title">
              Wat kan vandaag helpen?
            </h2>
          </div>
          <div className="space-y-5 leading-7 text-[#1F2937]/85">
            <p>
              Zelfzorg betekent aandacht geven aan wat je nodig hebt. Dat ziet er voor iedereen anders uit. Een kleine
              stap kan al waardevol zijn, ook als je weinig tijd, energie of mogelijkheden hebt.
            </p>
            <p>
              Zelfzorg betekent niet dat je alles zelf moet oplossen. Blijven klachten aanhouden of worden ze ernstig?
              Praat dan met je huisarts of studentenbegeleiding.
            </p>
          </div>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {selfCareSuggestions.map((suggestion) => (
            <article
              className="rounded-lg border border-[#7FB089]/50 bg-white p-6 transition-colors duration-200 hover:border-[#2F6F57] hover:bg-[#F0F7EF]"
              key={suggestion.title}
            >
              <h3 className="text-xl font-semibold text-[#2F6F57]">{suggestion.title}</h3>
              <p className="mt-3 leading-7 text-[#1F2937]/85">{suggestion.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="quiz-title" className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-10 sm:px-10 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">02 · Interactieve quiz</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="quiz-title">
          Leer en denk mee
        </h2>
        <p className="mt-5 max-w-3xl leading-7 text-[#1F2937]/85">
          Beantwoord acht situaties uit het studentenleven. Je ziet na elk antwoord een korte uitleg. Je antwoorden
          worden niet opgeslagen of doorgestuurd.
        </p>

        <div aria-live="polite" className="sr-only">
          {status === 'question' && `Vraag ${currentQuestion + 1} van ${quizQuestions.length}`}
          {status === 'feedback' && (hasAnsweredCorrectly ? 'Je antwoord is passend.' : 'Bekijk de uitleg bij je antwoord.')}
          {status === 'result' && `Je kennisresultaat is ${score} van ${quizQuestions.length}.`}
        </div>

        <div className="mt-8 rounded-lg border border-[#7FB089]/60 bg-white p-5 sm:p-8">
          {status === 'start' && (
            <div className="max-w-2xl">
              <h3 className="text-2xl font-semibold tracking-tight text-[#1F2937]">Klaar om te beginnen?</h3>
              <p className="mt-4 leading-7 text-[#1F2937]/85">
                Dit is geen test van jouw mentale gezondheid. De quiz gaat over algemene kennis en praktische situaties.
                Er is geen tijdslimiet.
              </p>
              <button
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2F6F57] px-5 py-3 font-semibold text-white transition hover:bg-[#245943] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2"
                onClick={startQuiz}
                type="button"
              >
                Start de quiz
              </button>
            </div>
          )}

          {(status === 'question' || status === 'feedback') && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">
                  Vraag {currentQuestion + 1} van {quizQuestions.length}
                </p>
                <p className="text-sm text-[#1F2937]/70">{score} juiste antwoorden tot nu toe</p>
              </div>
              <progress
                aria-label={`Voortgang: vraag ${currentQuestion + 1} van ${quizQuestions.length}`}
                className="mt-4 h-2 w-full accent-[#2F6F57]"
                max={quizQuestions.length}
                value={currentQuestion + 1}
              />
              <h3 className="mt-8 text-2xl font-semibold leading-tight tracking-tight text-[#1F2937]" id={`question-${currentQuestion}`} ref={headingRef} tabIndex={-1}>
                {question.question}
              </h3>
              <fieldset className="mt-6 space-y-3" disabled={status === 'feedback'}>
                <legend className="sr-only">Kies één antwoord</legend>
                {question.options.map((option, optionIndex) => {
                  const isSelected = selectedAnswer === optionIndex
                  const isCorrect = optionIndex === question.correctAnswer
                  const optionState =
                    status === 'feedback'
                      ? isCorrect
                        ? 'border-[#2F6F57] bg-[#F0F7EF]'
                        : isSelected
                          ? 'border-[#B45309] bg-[#FFF8ED]'
                          : 'border-[#7FB089]/40 bg-white'
                      : isSelected
                        ? 'border-[#2F6F57] bg-[#F0F7EF]'
                        : 'border-[#7FB089]/50 bg-white hover:border-[#2F6F57]'

                  return (
                    <label className={`flex cursor-pointer gap-3 rounded-lg border p-4 leading-7 text-[#1F2937] transition-colors ${optionState}`} key={option.label}>
                      <input
                        checked={isSelected}
                        className="mt-1 h-5 w-5 shrink-0 accent-[#2F6F57]"
                        name={`question-${currentQuestion}`}
                        onChange={() => setSelectedAnswer(optionIndex)}
                        type="radio"
                        value={optionIndex}
                      />
                      <span>
                        <span className="font-medium">{option.label}</span>
                        {status === 'feedback' && isSelected && (
                          <span className="mt-2 block text-sm text-[#1F2937]/80">
                            {isCorrect ? 'Passend antwoord. ' : 'Dit antwoord past minder goed. '}
                            {option.feedback}
                          </span>
                        )}
                        {status === 'feedback' && !isSelected && isCorrect && (
                          <span className="mt-2 block text-sm font-medium text-[#2F6F57]">Meest passende keuze.</span>
                        )}
                      </span>
                    </label>
                  )
                })}
              </fieldset>
              {status === 'question' && (
                <button
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2F6F57] px-5 py-3 font-semibold text-white transition hover:bg-[#245943] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#7FB089]"
                  disabled={selectedAnswer === null}
                  onClick={submitAnswer}
                  type="button"
                >
                  Bevestig antwoord
                </button>
              )}
              {status === 'feedback' && (
                <div className="mt-6 border-t border-[#7FB089]/50 pt-5" role="status">
                  <p className="leading-7 text-[#1F2937]/85">{question.explanation}</p>
                  <button
                    className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#2F6F57] px-5 py-3 font-semibold text-white transition hover:bg-[#245943] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2"
                    onClick={showNextQuestion}
                    type="button"
                  >
                    {currentQuestion === quizQuestions.length - 1 ? 'Bekijk mijn kennisresultaat' : 'Volgende vraag'}
                  </button>
                </div>
              )}
            </div>
          )}

          {status === 'result' && (
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-[#1F2937]" ref={headingRef} tabIndex={-1}>
                Je kennisresultaat
              </h3>
              <p className="mt-4 text-4xl font-semibold text-[#2F6F57]">
                {score} van {quizQuestions.length} juist
              </p>
              <p className="mt-4 max-w-2xl leading-7 text-[#1F2937]/85">
                Dit resultaat zegt alleen iets over de antwoorden in deze kennisquiz. Het is geen diagnose, risicoscore
                of bewijs over jouw mentale gezondheid.
              </p>
              <div className="mt-6 rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-5">
                <h4 className="font-semibold text-[#1F2937]">Een volgende stap</h4>
                <p className="mt-2 leading-7 text-[#1F2937]/85">
                  Lees verder in de <Link className="font-semibold text-[#2F6F57] underline underline-offset-4" to="/kennisbank">Kennisbank</Link> of bespreek
                  aanhoudende of ernstige klachten met je huisarts of studentenbegeleiding.
                </p>
              </div>
              <button
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg border-2 border-[#2F6F57] px-5 py-3 font-semibold text-[#2F6F57] transition hover:bg-[#F0F7EF] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2"
                onClick={startQuiz}
                type="button"
              >
                Opnieuw beginnen
              </button>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="reflection-title" className="grid gap-8 md:grid-cols-[0.75fr_1.25fr] md:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">03 · Zelfreflectie</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#1F2937]" id="reflection-title">
            Wat past bij jou?
          </h2>
        </div>
        <div className="space-y-5 leading-7 text-[#1F2937]/85">
          <p>
            Kies voor jezelf één kleine stap die deze week haalbaar voelt. Je hoeft je antwoord niet in te vullen of
            te delen: deze vraag is alleen bedoeld om rustig over na te denken.
          </p>
          <p className="rounded-lg border-y border-[#7FB089]/50 bg-[#F0F7EF] px-5 py-5 font-medium text-[#1F2937]">
            Wanneer zou jij een korte pauze, een moment buiten of een gesprek met iemand kunnen inplannen?
          </p>
        </div>
      </section>

      <section aria-labelledby="quiz-help-title" className="rounded-lg bg-[#2F6F57] px-5 py-10 text-white sm:px-8 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#DCEFD9]">Belangrijk om te weten</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl" id="quiz-help-title">
          Deze quiz is geen professionele hulp
        </h2>
        <div className="mt-5 max-w-3xl space-y-4 leading-7 text-white/90">
          <p>
            De quiz helpt je om kennis op te doen en over zelfzorg na te denken. Het resultaat zegt niets over je
            mentale gezondheid en vervangt geen diagnose, behandeling of persoonlijk advies.
          </p>
          <p>
            Heb je aanhoudende of ernstige klachten? Neem dan contact op met je huisarts of de studentenbegeleiding of
            STUVO van jouw onderwijsinstelling. Bij acute of levensbedreigende situaties bel je de hulpdiensten.
          </p>
          <p>
            Meer betrouwbare informatie vind je bij{' '}
            <a
              className="font-semibold text-[#DCEFD9] underline underline-offset-4 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href="https://www.thuisarts.nl/stress/ik-heb-al-heel-lang-stress"
              rel="noopener noreferrer"
              target="_blank"
            >
              Thuisarts.nl over stress
              <span className="sr-only"> (opent in een nieuw tabblad)</span>
            </a>
            .
          </p>
        </div>
      </section>
    </article>
  )
}

export default ZelfzorgQuizPage
