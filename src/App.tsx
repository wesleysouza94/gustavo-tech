import { CtaBanner } from './sections/CtaBanner/index.tsx'
import { Footer } from './sections/Footer/index.tsx'
import { Header } from './sections/Header/index.tsx'
import { Hero } from './sections/Hero/index.tsx'
import { Services } from './sections/Services/index.tsx'
import { Testimonials } from './sections/Testimonials/index.tsx'
import { WhyChoose } from './sections/WhyChoose/index.tsx'

export default function App() {
  return (
    <>
      <div className="page-atmosphere" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChoose />
        <Testimonials />
        <CtaBanner />
      </main>
      <Footer />
    </>
  )
}
