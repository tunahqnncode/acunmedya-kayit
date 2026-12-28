import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { egitimler, alanBul } from '../veri/egitimler'

const basliklar = ['Ad soyad', 'E-posta', 'Yaş', 'Adres', 'Bölüm', 'Kayıt tarihi']

export default function KayitTablosu() {
  const [kayitlar, setKayitlar] = useState([])
  const [yukleniyor, setYukleniyor] = useState(true)
  const [hata, setHata] = useState('')

  async function kayitlariGetir() {
    setYukleniyor(true)
    setHata('')

    // En yeni kayıt en üstte. Supabase tek seferde en fazla 1000 satır döndürür.
    const { data, error } = await supabase
      .from('kayitlar')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error(error)
      setHata('Kayıtlar getirilemedi. Yenile butonuyla tekrar dene.')
    } else {
      setKayitlar(data)
    }
    setYukleniyor(false)
  }

  // Tablo ilk açıldığında kayıtları getir
  useEffect(() => {
    kayitlariGetir()
  }, [])

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-4xl font-semibold">Kayıtlar ({kayitlar.length})</h1>
        <button className="buton" onClick={kayitlariGetir} disabled={yukleniyor}>
          {yukleniyor ? 'Yükleniyor...' : 'Yenile'}
        </button>
      </div>

      {/* Hangi alana kaç kişi kaydolmuş */}
      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {egitimler.map((egitim) => (
          <div key={egitim.alan} className="p-4 text-black" style={{ backgroundColor: egitim.renk }}>
            <p className="text-5xl font-semibold">
              {kayitlar.filter((kayit) => alanBul(kayit.bolum)?.alan === egitim.alan).length}
            </p>
            <p className="text-lg font-medium">{egitim.alan}</p>
          </div>
        ))}
      </div>

      {hata && <p role="alert" className="text-red-400">{hata}</p>}

      {!hata && !yukleniyor && kayitlar.length === 0 && (
        <p className="text-lg text-neutral-300">
          Gösterilecek kayıt yok. Form doldurulduysa, giriş yaptığın mailin schema.sql
          dosyasındaki yönetici maili ile aynı olduğunu kontrol et.
        </p>
      )}

      {kayitlar.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-4xl text-left">
            <thead className="border-b-2 border-white">
              <tr>
                {basliklar.map((baslik) => (
                  <th key={baslik} className="px-3 py-3 font-medium">{baslik}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {kayitlar.map((kayit) => (
                <tr key={kayit.id} className="border-b border-neutral-700 align-top hover:bg-neutral-900">
                  <td className="px-3 py-3 font-medium">{kayit.ad} {kayit.soyad}</td>
                  <td className="px-3 py-3">{kayit.email}</td>
                  <td className="px-3 py-3">{kayit.yas}</td>
                  <td className="max-w-xs px-3 py-3 break-words">{kayit.adres}</td>
                  <td className="px-3 py-3">
                    <span
                      className="inline-block px-2 text-black"
                      style={{ backgroundColor: alanBul(kayit.bolum)?.renk ?? '#ffffff' }}
                    >
                      {kayit.bolum}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {new Date(kayit.created_at).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
