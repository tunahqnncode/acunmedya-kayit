import { useState } from 'react'
import { supabase } from '../supabase'
import FormAlani from './FormAlani'

export default function YoneticiGirisi() {
  const [email, setEmail] = useState('')
  const [sifre, setSifre] = useState('')
  const [hata, setHata] = useState('')

  async function girisYap(e) {
    e.preventDefault()
    setHata('')

    const { error } = await supabase.auth.signInWithPassword({ email, password: sifre })

    if (error) {
      console.error(error)
      setHata('Giriş yapılamadı. Mail adresini ve şifreni kontrol et.')
    }
    // Giriş başarılıysa Kayitlar sayfası bunu kendisi fark edip listeyi açar
  }

  return (
    <form onSubmit={girisYap} className="mx-auto max-w-sm space-y-5">
      <h1 className="text-4xl font-semibold">Yönetici girişi</h1>

      <FormAlani baslik="E-posta">
        <input
          className="girdi"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </FormAlani>

      <FormAlani baslik="Şifre">
        <input
          className="girdi"
          type="password"
          autoComplete="current-password"
          value={sifre}
          onChange={(e) => setSifre(e.target.value)}
          required
        />
      </FormAlani>

      {hata && <p role="alert" className="text-red-400">{hata}</p>}

      <button className="buton w-full">Giriş yap</button>
    </form>
  )
}
