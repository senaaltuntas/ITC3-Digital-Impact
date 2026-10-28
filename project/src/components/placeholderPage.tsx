import {useDocumentTitle} from '@/hooks/useDocumentTitle'

type PlaceholderPageProps = {
  title: string
  description: string
}

export function PlaceholderPage({description, title}: PlaceholderPageProps) {
  useDocumentTitle(title)

  return (
    <section aria-labelledby="page-title" className="rounded-2xl border border-[#7FB089]/70 bg-white p-7 shadow-[0_12px_30px_rgba(47,111,87,0.08)] sm:p-12">
      <div aria-hidden="true" className="mb-6 h-1.5 w-16 rounded-full bg-[#7FB089]" />
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#2F6F57]">MindBloom</p>
      <h1 className="text-3xl font-bold tracking-tight text-[#1F2937] sm:text-4xl" id="page-title">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-[#1F2937]/85">{description}</p>
    </section>
  )
}
