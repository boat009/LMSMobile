import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import LoanCreate from './pages/LoanCreate'
import './App.css'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/loan-create" element={<LoanCreate />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
