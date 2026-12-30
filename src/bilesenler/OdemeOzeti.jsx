import { ucretBul, ON_ODEME_YUZDESI } from '../veri/egitimler'

// 45000 -> 45.000 TL
function tlYaz(tutar) {
  return `${tutar.toLocaleString('tr-TR')} TL`
}

// Kayıt tamamlanınca seçilen bölümün ücretini gösterir
export default function OdemeOzeti({ bolum }) {
  const toplam = ucretBul(bolum)
  const onOdeme = (toplam * ON_ODEME_YUZDESI) / 100
  const kalan = toplam - onOdeme

  return (
    <div className="mt-8">
      <dl className="border-2 border-neutral-600 text-lg">
        <div className="flex justify-between gap-4 px-5 py-4">
          <dt>Toplam ücret</dt>
          <dd className="font-semibold">{tlYaz(toplam)}</dd>
        </div>

        {/* En önemli satır: şimdi ödenecek tutar, seçilen alanın renginde */}
        <div className="flex items-center justify-between gap-4 bg-vurgu px-5 py-4 text-black">
          <dt className="font-medium">Ön ödeme (%{ON_ODEME_YUZDESI})</dt>
          <dd className="text-2xl font-semibold whitespace-nowrap sm:text-3xl">{tlYaz(onOdeme)}</dd>
        </div>

        <div className="flex justify-between gap-4 px-5 py-4">
          <dt>Kalan tutar</dt>
          <dd className="font-semibold">{tlYaz(kalan)}</dd>
        </div>
      </dl>

      <p className="mt-2 text-neutral-400">Ücretler örnektir, bu site bir ödev projesidir.</p>
    </div>
  )
}
