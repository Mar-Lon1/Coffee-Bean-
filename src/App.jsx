import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import HomeSection1 from './components/HomeSection1'
import HomeSection2 from './components/HomeSection2'
import HomeSection3 from './components/HomeSection3'
import HomeSection4 from './components/HomeSection4'
import HomeSection5 from './components/HomeSection5'
import Subscribe from './components/Subscribe'

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />

        <Route path='/HomeSection2' element={<HomeSection2 />} />
        <Route path='/HomeSection3' element={<HomeSection3 />} />
        <Route path='/HomeSection4' element={<HomeSection4 />} />
        <Route path='/HomeSection5' element={<HomeSection5 />} />
        <Route path='/Subscribe' element={<Subscribe />} />




      </Routes>
      < Footer />
    </BrowserRouter>
  )
}
export default App