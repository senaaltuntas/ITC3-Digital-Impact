import {useEffect, useRef, useState} from 'react'
import {NavLink, useLocation} from 'react-router'

const navigationItems = [
  {label: 'Home', path: '/'},
  {label: 'Stress en angst', path: '/stress-angst'},
  {label: 'Slaap en herstel', path: '/slaap-herstel'},
  {label: 'Kennisbank', path: '/kennisbank'},
  {label: 'Nieuws', path: '/nieuws-projecten'},
  {label: 'Zelfzorg', path: '/zelfzorg-quiz'},
  {label: 'Over ons', path: '/over-ons-contact'},
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const location = useLocation()

  useEffect(() => {
    if (isOpen) {
      firstLinkRef.current?.focus()
    }
  }, [isOpen])

  
  useEffect(() => {
    if (!isOpen) return

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape' || event.key === 'Esc') {
        event.preventDefault()
        setIsOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen])

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  return (
    <nav aria-label="Hoofdnavigatie" className="relative w-auto">
      <button
        aria-label={isOpen ? 'Navigatiemenu sluiten' : 'Navigatiemenu openen'}
        aria-controls="main-navigation"
        aria-expanded={isOpen}
        className="flex min-w-28 items-center justify-between gap-3 rounded-lg border border-[#2F6F57]/40 bg-white px-4 py-2.5 text-left font-semibold text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2 max-[359px]:min-w-20 max-[359px]:gap-1 max-[359px]:px-2 lg:hidden"
        onClick={() => setIsOpen((open) => !open)}
        ref={menuButtonRef}
        type="button"
      >
        Menu
        <span aria-hidden="true" className="text-xl text-[#2F6F57]">
          {isOpen ? '×' : '☰'}
        </span>
      </button>
      <ul
        className={`${isOpen ? 'flex' : 'hidden'} absolute right-0 top-full z-40 mt-2 w-[min(20rem,calc(100vw-2rem))] flex-col gap-1 rounded-xl border border-[#7FB089] bg-white p-2 shadow-lg lg:static lg:mt-0 lg:flex lg:w-auto lg:flex-row lg:flex-wrap lg:justify-end lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        id="main-navigation"
      >
        {navigationItems.map((item) => (
          <li key={item.path}>
            <NavLink
              className={({isActive}) =>
                `nav-link block rounded-md px-3 py-2 text-sm font-medium text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#2F6F57] focus:ring-offset-2 ${
                  isActive ? 'is-active' : ''
                }`
              }
              end={item.path === '/'}
              onClick={() => setIsOpen(false)}
              ref={item.path === '/' ? firstLinkRef : undefined}
              to={item.path}
            >
              <span className="nav-link-label">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
