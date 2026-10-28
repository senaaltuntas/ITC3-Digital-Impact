import type {MouseEvent} from 'react'

export function SkipLink() {
  function focusMainContent(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    const mainContent = document.getElementById('main-content')
    mainContent?.focus()
  }

  return (
    <a
      className="skip-link absolute left-1/2 top-2 z-50 whitespace-nowrap rounded-md bg-[#2F6F57] px-4 py-2 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#1F2937] focus:ring-offset-2"
      href="#main-content"
      onClick={focusMainContent}
    >
      Ga naar hoofdinhoud
    </a>
  )
}
