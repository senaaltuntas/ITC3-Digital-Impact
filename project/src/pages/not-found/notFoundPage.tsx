import {Link} from 'react-router'
import {useDocumentTitle} from '@/hooks/useDocumentTitle'

function NotFoundPage() {
  useDocumentTitle('Pagina niet gevonden')

  return (
    <section aria-labelledby="page-title" className="rounded-xl border border-[#7FB089] bg-white p-6 shadow-sm sm:p-10">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#2F6F57]">404</p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" id="page-title">
        Pagina niet gevonden
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8">
        Deze pagina bestaat niet. Ga terug naar de homepage om verder te gaan.
      </p>
      <Link
        className="mt-6 inline-block rounded-md bg-[#2F6F57] px-4 py-2 font-semibold text-white underline-offset-4 hover:bg-[#245943] hover:underline focus:outline-none focus:ring-2 focus:ring-[#1F2937] focus:ring-offset-2"
        to="/"
      >
        Naar de homepage
      </Link>
    </section>
  )
}

export default NotFoundPage
