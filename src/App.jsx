import Home from './components/Home'
import NavBar from './components/NavBar'
import LoginForm from './components/LoginForm'
import TextEditor from './components/TextEditor'
import News from './components/News'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  
  return (
    <Router>
      <NavBar/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<LoginForm />} />
        <Route path='/text-editor' element={<TextEditor />} />
        <Route path='/news' element={<News />} />
      </Routes>
    </Router>
  )
}

export default App
