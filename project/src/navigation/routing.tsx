import {Suspense, type FunctionComponent} from 'react'
import {Route, Routes} from 'react-router'
import Loading from '@/components/loading'
import {SiteLayout} from '@/layouts/SiteLayout'
import NotFoundPage from '@/pages/not-found/notFoundPage'
import CookiesPage from '@/pages/cookies/cookiesPage'
import HomePage from '@/pages/home/homePage'
import KennisbankPage from '@/pages/kennisbank/kennisbankPage'
import NieuwsProjectenPage from '@/pages/nieuws-projecten/nieuwsProjectenPage'
import OverOnsContactPage from '@/pages/over-ons-contact/overOnsContactPage'
import PrivacyPage from '@/pages/privacy/privacyPage'
import SlaapHerstelPage from '@/pages/slaap-herstel/slaapHerstelPage'
import StressAngstPage from '@/pages/stress-angst/stressAngstPage'
import ZelfzorgQuizPage from '@/pages/zelfzorg-quiz/zelfzorgQuizPage'

const Routing: FunctionComponent = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route element={<HomePage />} path="/" />
          <Route element={<StressAngstPage />} path="/stress-angst" />
          <Route element={<SlaapHerstelPage />} path="/slaap-herstel" />
          <Route element={<KennisbankPage />} path="/kennisbank" />
          <Route element={<NieuwsProjectenPage />} path="/nieuws-projecten" />
          <Route element={<ZelfzorgQuizPage />} path="/zelfzorg-quiz" />
          <Route element={<OverOnsContactPage />} path="/over-ons-contact" />
          <Route element={<PrivacyPage />} path="/privacy" />
          <Route element={<CookiesPage />} path="/cookies" />
          <Route element={<NotFoundPage />} path="*" />
        </Route>
      </Routes>
    </Suspense>
  )
}

export default Routing
