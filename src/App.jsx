import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import BillCalculator from './pages/BillCalculator'
import Analyzer from './pages/Analyzer'
import Upload from './pages/Upload'
import Login from './pages/Auth/Login'
import Signup from './pages/Auth/Signup'
import Header from './components/Common/Header'

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
        <Route path="/bill-calculator" element={<BillCalculator />} />
        <Route path="/upload" element={<Upload />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/analyzer" element={<Analyzer />} />
      </Routes>
    </Router>
  )
}

export default App
