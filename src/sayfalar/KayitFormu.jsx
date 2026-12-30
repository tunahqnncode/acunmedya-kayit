import { useState } from 'react'
import { supabase, BAGLANTI_YOK } from '../supabase'
import { egitimler } from '../veri/egitimler'
import FormAlani from '../bilesenler/FormAlani'
import BolumSecimi from '../bilesenler/BolumSecimi'
import OdemeOzeti from '../bilesenler/OdemeOzeti'
import OgrenciKarti from '../bilesenler/OgrenciKarti'
import RenkSeritleri from '../bilesenler/RenkSeritleri'

// Buradaki isimler, Supabase'deki tablonun sütun isimleriyle aynı
const bosForm = { ad: '', soyad: '', email: '', yas: '', adres: '', bolum: '' }

export default function KayitFormu() {
  const [form, setForm] = useState(bosForm)
  const [alan, setAlan] = useState('') // Televizyon, Gastronomi, Dijital veya Yazılım
  const [gonderiliyor, setGonderiliyor] = useState(false)
  const [tamamlandi, setTamamlandi] = useState(false)
  const [hata, setHata] = useState('')

  // Hangi input değiştiyse (name) sadece onun değerini günceller
  function degistir(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Alan değişince eski alanın bölümü seçili kalmasın diye bölümü temizler
  function alanSec(yeniAlan) {
    setAlan(yeniAlan)
    setForm({ ...form, bolum: '' })
  }

  async function gonder(e) {
    e.preventDefault() // sayfanın yenilenmesini engeller
    setHata('')

    if (!supabase) {
      setHata(BAGLANTI_YOK)
      return
    }

    // Baştaki ve sondaki boşlukları sil, yaşı sayıya çevir
    const yeniKayit = {
      ad: form.ad.trim(),
      soyad: form.soyad.trim(),
      email: form.email.trim(),
      yas: Number(form.yas),
      adres: form.adres.trim(),
      bolum: form.bolum,
    }

    if (!yeniKayit.ad || !yeniKayit.soyad || !yeniKayit.adres) {
      setHata('Ad, soyad ve adres boş bırakılamaz.')
      return
    }

    // Kaydı Supabase'deki "kayitlar" tablosuna ekle
    setGonderiliyor(true)
    const { error } = await supabase.from('kayitlar').insert(yeniKayit)
    setGonderiliyor(false)

    if (error) {
      console.error(error)
      setHata('Kayıt gönderilemedi. İnternet bağlantını kontrol edip tekrar dene.')
      return
    }

    setTamamlandi(true)
  }

  function yeniKayitAc() {
    setForm(bosForm)
    setAlan('')
    setTamamlandi(false)
  }

  // Seçilen alanın rengi (--vurgu) butonda, kartta ve input'larda kullanılır
  const seciliEgitim = egitimler.find((egitim) => egitim.alan === alan)
  const renk = seciliEgitim ? { '--vurgu': seciliEgitim.renk } : {}

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[5fr_6fr]" style={renk}>
      {/* Sol taraf: renk şeritleri ve canlı öğrenci kartı */}
      <aside className="relative flex items-center justify-center overflow-hidden py-10 lg:sticky lg:top-0 lg:h-screen">
        <RenkSeritleri seciliAlan={alan} />
        <OgrenciKarti form={form} alan={alan} tamamlandi={tamamlandi} />
      </aside>

      {/* Sağ taraf: form veya teşekkür mesajı */}
      <main className="flex items-center px-6 py-8 lg:px-16 lg:py-6">
        <div className="mx-auto w-full max-w-xl">
          {tamamlandi ? (
            <div role="status">
              <h1 className="text-5xl leading-tight font-semibold break-words lg:text-6xl">Kaydın alındı, {form.ad.trim()}.</h1>
              <p className="mt-3 text-lg text-neutral-300">Seçtiğin bölüm: {form.bolum}</p>
              <OdemeOzeti bolum={form.bolum} />
              <button className="buton mt-8" onClick={yeniKayitAc}>Yeni kayıt yap</button>
            </div>
          ) : (
            <form onSubmit={gonder} className="space-y-4">
              <h1 className="mb-6 text-5xl font-semibold">Akademiye kaydol</h1>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormAlani baslik="Ad">
                  <input className="girdi" name="ad" autoComplete="given-name" maxLength={100}
                    value={form.ad} onChange={degistir} required />
                </FormAlani>

                <FormAlani baslik="Soyad">
                  <input className="girdi" name="soyad" autoComplete="family-name" maxLength={100}
                    value={form.soyad} onChange={degistir} required />
                </FormAlani>
              </div>

              <div className="grid gap-5 sm:grid-cols-[1fr_7rem]">
                <FormAlani baslik="E-posta">
                  <input className="girdi" name="email" type="email" autoComplete="email" maxLength={200}
                    value={form.email} onChange={degistir} required />
                </FormAlani>

                <FormAlani baslik="Yaş">
                  <input className="girdi" name="yas" type="number" min="1" max="120"
                    value={form.yas} onChange={degistir} required />
                </FormAlani>
              </div>

              <FormAlani baslik="Adres">
                <textarea className="girdi" name="adres" rows="2" autoComplete="street-address" maxLength={500}
                  value={form.adres} onChange={degistir} required />
              </FormAlani>

              <BolumSecimi
                alan={alan}
                bolum={form.bolum}
                alanSec={alanSec}
                bolumSec={(bolum) => setForm({ ...form, bolum })}
              />

              {hata && <p role="alert" className="text-red-400">{hata}</p>}

              <button className="buton w-full" disabled={gonderiliyor}>
                {gonderiliyor ? 'Gönderiliyor...' : 'Kaydı gönder'}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}
