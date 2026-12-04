import { Footer, Gallery, Header, Hero, Realisations, Services, TopBar } from './components'
import { FloatingWhatsApp, ScrollToTop } from './components/ui'

const sections = [Services, Realisations, Gallery]

export default function App() {
  return (
    <div className="font-sans text-slate-800">
      <TopBar />
      <Header />
      <Hero />
      <main>
        {sections.map((Section, index) => <Section key={index} />)}
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingWhatsApp />
    </div>
  )
}
