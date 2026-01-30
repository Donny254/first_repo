import { useState } from 'react'
import { route, Routes, BrowserRouter, Links } from 'react-outer-dom'
import ServiceList from './components/ServiceList/ServiceList'
import ServiceCard from './components/Servicecard/ServiceCard'
import Home from './components/Home'
import AboutUs from './components/AboutUs'
import Contact from './components/Contact'
import DarkMode from './components/DarkMode'
import inputForm from './components/inputForm'
import ProductCard from './components/ProductCard'
import ProductCardList from './components/ProductCardList'
import SearchBar from './components/SearchBar'
import ServiceCard from './components/Servicecard/ServiceCard'
import ServiceList from './components/ServiceList/ServiceList'
import { BrowserRouter, Links, Route, Routes } from 'react-router'

// links all functional components

function App() {

  const services = [

  ]
  return (
    <>
      <BrowserRouter>
        <UserContext.Provider value={{ user, setuser }}>
          <nav className='nav-bar'>
            <link to="./Home">Home</link>
            <link to="./Servicecard">Service</link>
            <link to="./Store">Store</link>
          </nav>
          <Routes>
            <Route path='' element={<Home caption={caption} />} />
            <Route path='./Service' element={<ServiceCard />} />
            <Route path='./Store' element={<Store />} />
            <Route path='./form' element={<InputForm />} />


          </Routes>

        </UserContext.Provider>

      </BrowserRouter>

    </>
  )
}

export default App
