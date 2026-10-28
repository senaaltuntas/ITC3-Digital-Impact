import {Link} from 'react-router'

export function MindBloomLogo() {
  return (
    <Link
      aria-label="MindBloom home"
      className="inline-flex w-fit items-center gap-3 rounded-xl text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2 max-[359px]:gap-2"
      to="/"
    >
      <svg aria-hidden="true" className="h-11 w-11 shrink-0 max-[359px]:h-9 max-[359px]:w-9" viewBox="0 0 48 48">
        <circle cx="24" cy="24" fill="#DCEFD9" r="22" />
        <path d="M24 37C24 27 26 18 34 12" fill="none" stroke="#2F6F57" strokeLinecap="round" strokeWidth="3" />
        <path d="M25 25C18 24 13 20 12 14c7 0 12 3 13 11Z" fill="#7FB089" />
        <path d="M26 20c1-6 5-10 11-11 0 7-4 11-11 13Z" fill="#2F6F57" />
      </svg>
      <span className="text-2xl font-bold tracking-tight max-[359px]:text-xl">
        Mind<span className="text-[#2F6F57]">Bloom</span>
      </span>
    </Link>
  )
}
