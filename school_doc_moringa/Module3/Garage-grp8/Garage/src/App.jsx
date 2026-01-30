import { useState } from 'react'
import { route, Routes, BrowserRouter, Links } from 'react-outer-dom'
import ServiceList from './components/Service/Service'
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
import ServiceList from './components/Service/Service'
import { BrowserRouter, Links, Route, Routes } from 'react-router'

// links all functional components

function App() {
  const [user, setUser] = useState("Garage");
  const [total, setTotal] = useState(0);

  const services = [

  ]
  return (
    <>
      <BrowserRouter>
        <UserContext.Provider value={{ user, setUser, total, setTotal }}>
          <h1>Welcome {user}</h1>

          <h2>Products</h2>
          <ProductCardList type="products" />

          <h2>Services</h2>
          <ProductCardList type="services" />

          <h3>Total: {total}</h3>
          <nav className='nav-bar'>
            <link to="./Home">Home</link>
            <link to="./">Service</link>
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
