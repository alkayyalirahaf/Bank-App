
import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/home'
import { Footer } from './components/home'

import Home from './pages/Home'
import AddAccount from './pages/AddAccount'
import About from './pages/About'




function App() {

  return (
    <>



    
  <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-account" element={<AddAccount />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer />
    </BrowserRouter>
    </>
  )
}

export default App
