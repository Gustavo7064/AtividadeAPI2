import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Disney from './pages/Disney'
import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="nav-logo">
            🎬 Disney Universe
          </Link>
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/disney" className="nav-link">
                Personagens
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/disney" element={<Disney />} />
      </Routes>
    </div>
  )
}

export default App
