import { Routes, Route } from 'react-router-dom'
import RegistrationForm from './pages/RegistrationForm'
import Registrations from './pages/Registrations'

// Decides which page opens at which address
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RegistrationForm />} />
      <Route path="/kayitlar" element={<Registrations />} />
      <Route path="*" element={<p className="p-10 text-xl">Böyle bir sayfa yok.</p>} />
    </Routes>
  )
}
