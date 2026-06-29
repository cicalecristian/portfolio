import { Route, Routes } from "react-router-dom"
import About from "./components/About/About.jsx"
import Contact from "./components/Contact/Contact.jsx"
import Footer from "./components/Footer/Footer.jsx"
import Hero from "./components/Hero/Hero.jsx"
import Navbar from "./components/Navbar/Navbar.jsx"
import Projects from "./components/Projects/Projects.jsx"
import Skills from "./components/Skills/Skills.jsx"
import "./App.css"
import ErrorPage from "./components/ErrorPage/ErrorPage.jsx"

function HomePage() {
  return (
    <div className="portfolio-page">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="*" element={<ErrorPage />} />
    </Routes>
  )
}

export default App
