import { useState } from 'react'
import { supabase } from '../supabase'
import FormField from './FormField'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleLogin(e) {
    e.preventDefault()
    setErrorMessage('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      console.error(error)
      setErrorMessage('Giriş yapılamadı. Mail adresini ve şifreni kontrol et.')
    }
    // If the login succeeds, the Registrations page notices it and shows the list
  }

  return (
    <form onSubmit={handleLogin} className="mx-auto max-w-sm space-y-5">
      <h1 className="text-4xl font-semibold">Yönetici girişi</h1>

      <FormField label="E-posta">
        <input
          className="input"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </FormField>

      <FormField label="Şifre">
        <input
          className="input"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </FormField>

      {errorMessage && <p role="alert" className="text-red-400">{errorMessage}</p>}

      <button className="button w-full">Giriş yap</button>
    </form>
  )
}
