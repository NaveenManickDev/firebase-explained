
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './Login'
import Signup from './Signup'
import Home from './Home'

function App() {

  return (
    <BrowserRouter>
      <nav>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
