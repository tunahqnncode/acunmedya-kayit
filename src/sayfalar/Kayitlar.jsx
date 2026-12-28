import { useEffect, useState } from 'react'
import { supabase, BAGLANTI_YOK } from '../supabase'
import Logo from '../bilesenler/Logo'
import RenkSeritleri from '../bilesenler/RenkSeritleri'
import YoneticiGirisi from '../bilesenler/YoneticiGirisi'
import KayitTablosu from '../bilesenler/KayitTablosu'

export default function Kayitlar() {
  const [oturum, setOturum] = useState(null)
  const [kontrolEdiliyor, setKontrolEdiliyor] = useState(true)

  // Sayfa açılınca, giriş ve çıkış yapılınca Supabase bize haber verir
  useEffect(() => {
    if (!supabase) return

    const { data } = supabase.auth.onAuthStateChange((olay, yeniOturum) => {
      setOturum(yeniOturum)
      setKontrolEdiliyor(false)
    })

    return () => data.subscription.unsubscribe() // sayfadan çıkınca dinlemeyi bırak
  }, [])

  // Duruma göre sayfada ne gösterileceğini seç
  let icerik
  if (!supabase) icerik = <p role="alert" className="text-lg text-red-400">{BAGLANTI_YOK}</p>
  else if (kontrolEdiliyor) icerik = <p className="text-lg">Yükleniyor...</p>
  else if (!oturum) icerik = <YoneticiGirisi />
  else icerik = <KayitTablosu />

  return (
    <div className="min-h-screen">
      <header className="relative flex items-center justify-between overflow-hidden px-6">
        <RenkSeritleri />
        <Logo className="relative w-36" />
        {oturum && (
          <button
            className="relative cursor-pointer bg-black px-5 py-2 text-lg text-white hover:bg-neutral-800"
            onClick={() => supabase.auth.signOut()}
          >
            Çıkış yap
          </button>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">{icerik}</main>
    </div>
  )
}
