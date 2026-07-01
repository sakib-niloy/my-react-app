import { useState } from 'react'
import Home from './components/Home'
import NavBar from './components/NavBar'
import LoginForm from './components/LoginForm'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  
  return (
    <Router>
      <NavBar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<LoginForm />} />
      </Routes>
    </Router>
  )
}

export default App
