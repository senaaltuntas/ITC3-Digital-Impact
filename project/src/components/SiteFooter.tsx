import {Link} from 'react-router'

export function SiteFooter() {
  return (
    <footer className="border-t border-[#7FB089]/60 bg-[#E3EFE2] px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-5 text-sm text-[#1F2937] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-bold tracking-tight text-[#2F6F57]">MindBloom</p>
            <p className="mt-1 text-[#1F2937]">Bloei op jouw tempo.</p>
          </div>
          <nav aria-label="Juridische en contactinformatie">
            <ul className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <li>
                <Link className="footer-link rounded font-medium text-[#2F6F57] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2" to="/privacy">
                  Privacy
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#2F6F57]/70">-</li>
              <li>
                <Link className="footer-link rounded font-medium text-[#2F6F57] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2" to="/cookies">
                  Cookies
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#2F6F57]/70">-</li>
              <li>
                <Link className="footer-link rounded font-medium text-[#2F6F57] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2" to="/over-ons-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-6 border-t border-[#7FB089]/40 pt-4 text-xs text-[#1F2937]/75">
          <p>© 2026 MindBloom. Educatief schoolproject.</p>
          <p className="mt-2 max-w-3xl leading-5">
            Deze website is gemaakt in het kader van een onderwijsproject. De inhoud vertegenwoordigt de mening van de
            makers en niet noodzakelijk die van de onderwijsinstelling.
          </p>
        </div>
      </div>
    </footer>
  )
}
