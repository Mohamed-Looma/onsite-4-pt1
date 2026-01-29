import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import ProductList from './Components/ProductList'
import Contact from './Components/Contact'
import About from './Components/About'
import ProductDetail from './Components/ProductDetails';


function App() {
  return (
    <>
      <Navbar/>
      <div className='container mt-4'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ProductList" element={<ProductList />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/About" element={<About />} />
        <Route path="/ProductList/:id" element={<ProductDetail />} />

        </Routes>
      </div>
    </>
  )
}

export default App