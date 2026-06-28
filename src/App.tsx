import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Competitions from './components/Competitions'
import UserJourney from './components/UserJourney'
import About from './components/About'
import Disciplines from './components/Disciplines'
import WhyRegister from './components/WhyRegister'
import JoinEcosystem from './components/JoinEcosystem'
import Sponsors from './components/Sponsors'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-[#0a0a0c] min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Competitions />
        <UserJourney />
        <About />
        <Disciplines />
        <WhyRegister />
        <JoinEcosystem />
        <Sponsors />
      </main>
      <Footer />
    </div>
  )
}
