import { useState } from 'react'
import './App.css'
import Navbar from './components/navbar.jsx'
import Hero from './components/hero.jsx'
import Tentang from './components/tentang.jsx'
import Kalkulator from './components/kalkulator.jsx'
import Quiz from './components/quiz.jsx'
import Edukasi from './components/edukasi.jsx'
import Kontak from './components/kontak.jsx'
import Footer from './components/footer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <Tentang />
      <Kalkulator />
      <Quiz />
      <Edukasi />
      <Kontak />
      <Footer />
    </>
  )
}

export default App
