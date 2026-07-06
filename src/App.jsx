import Home from './components/Home'
import NavBar from './components/NavBar'
import LoginForm from './components/LoginForm'
import TextEditor from './components/TextEditor'
import News from './components/News'
import Users from './components/Users'
import Posts from './components/Posts'
import PostById from './components/PostById'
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
        <Route path='/users' element={<Users />} />
        <Route path='/posts' element={<Posts />} />
        <Route path='/posts/post-by-id/:id' element={<PostById />} />
      </Routes>
    </Router>
  )
}

export default App
