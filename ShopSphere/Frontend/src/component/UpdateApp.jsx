
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<h1>Welcome to ShopSphere!</h1>} />
      </Routes>

    </BrowserRouter>
  )
}

export default App
