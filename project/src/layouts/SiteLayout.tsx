import {useEffect, useRef} from 'react'
import {Outlet, useLocation} from 'react-router'
import {SiteFooter} from '@/components/SiteFooter'
import {MindBloomLogo} from '@/components/MindBloomLogo'
import {SkipLink} from '@/components/SkipLink'
import {Navbar} from '@/navigation/navbar'

export function SiteLayout() {
  const mainContentRef = useRef<HTMLElement>(null)
  const location = useLocation()
  const previousPathRef = useRef(location.pathname)
  const isHomePage = location.pathname === '/'

  useEffect(() => {
    if (previousPathRef.current === location.pathname) {
      return
    }

    previousPathRef.current = location.pathname

    // Bij een hashlink beheert de doelpagina zelf de focus.
    if (location.hash) {
      return
    }

    // Bij een gewone routewissel gaat de focus naar de hoofdinhoud.
    mainContentRef.current?.focus({preventScroll: true})
    window.scrollTo({top: 0, left: 0, behavior: 'instant'})
  }, [location.pathname, location.hash])

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFCF9] text-[#1F2937]">
      <SkipLink />
      <header className="sticky top-0 z-30 border-b border-[#7FB089]/60 bg-[#E8F2E7] px-4 py-4 shadow-[0_1px_4px_rgba(47,111,87,0.05)] max-[359px]:px-2 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-row items-center justify-between gap-4 max-[359px]:gap-2 lg:gap-8">
          <MindBloomLogo />
          <Navbar />
        </div>
      </header>
      <main
        className={`flex-1 ${isHomePage ? 'py-0' : 'px-4 py-12 sm:px-6 sm:py-16'}`}
        id="main-content"
        ref={mainContentRef}
        tabIndex={-1}
      >
        <div className={isHomePage ? 'max-w-none' : 'mx-auto max-w-6xl'}>
          <Outlet />
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
