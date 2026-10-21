import {createRoot} from 'react-dom/client'
import {StrictMode} from 'react'
// import Navbar from '@/navigation/navbar.tsx'
import './main.css'

const root = createRoot(document.getElementById('root') as HTMLElement)

root.render(
  <StrictMode>
    {/* <Navbar /> */}
    <div className="w-auto block m-4"></div>
  </StrictMode>,
)