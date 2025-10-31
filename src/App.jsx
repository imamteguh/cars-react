import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Index from './pages'
import CarDetails from './pages/CarDetails'

const App = () => {
  return (
    <>
      <Router>
        <Nav />
        <Routes>
          <Route path='/' element={<Index />}></Route>
          <Route path='/car/:id' element={<CarDetails />}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App