import { Routes, Route } from 'react-router-dom'
import KayitFormu from './sayfalar/KayitFormu'
import Kayitlar from './sayfalar/Kayitlar'

// Hangi adreste hangi sayfanın açılacağını burada belirliyoruz
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<KayitFormu />} />
      <Route path="/kayitlar" element={<Kayitlar />} />
      <Route path="*" element={<p className="p-10 text-xl">Böyle bir sayfa yok.</p>} />
    </Routes>
  )
}
