import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import CreativeServices from './pages/CreativeServices'
import BusinessSolutions from './pages/BusinessSolutions'
import About from './pages/About'
import Contact from './pages/Contact'

function App() {
  return (
    <div className="app">
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/creative-services" element={<CreativeServices />} />
          <Route path="/business-solutions" element={<BusinessSolutions />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
