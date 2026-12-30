import { useEffect, useState } from 'react'
import { supabase, NO_CONNECTION_MESSAGE } from '../supabase'
import Logo from '../components/Logo'
import ColorStripes from '../components/ColorStripes'
import AdminLogin from '../components/AdminLogin'
import RegistrationTable from '../components/RegistrationTable'

export default function Registrations() {
  const [session, setSession] = useState(null)
  const [checkingSession, setCheckingSession] = useState(true)

  // Supabase tells us when the page opens and when the user logs in or out
  useEffect(() => {
    if (!supabase) return

    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession)
      setCheckingSession(false)
    })

    return () => data.subscription.unsubscribe() // stop listening when leaving the page
  }, [])

  // Choose what to show on the page
  let content
  if (!supabase) content = <p role="alert" className="text-lg text-red-400">{NO_CONNECTION_MESSAGE}</p>
  else if (checkingSession) content = <p className="text-lg">Yükleniyor...</p>
  else if (!session) content = <AdminLogin />
  else content = <RegistrationTable />

  return (
    <div className="min-h-screen">
      <header className="relative flex items-center justify-between overflow-hidden px-6">
        <ColorStripes />
        <Logo className="relative w-36" />
        {session && (
          <button
            className="relative cursor-pointer bg-black px-5 py-2 text-lg text-white hover:bg-neutral-800"
            onClick={() => supabase.auth.signOut()}
          >
            Çıkış yap
          </button>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">{content}</main>
    </div>
  )
}
