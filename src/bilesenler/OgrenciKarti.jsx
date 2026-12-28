import Logo from './Logo'

// Form doldurulurken bilgileri canlı olarak gösteren kart
export default function OgrenciKarti({ form, alan, tamamlandi }) {
  const adSoyad = `${form.ad} ${form.soyad}`.trim()

  return (
    <div
      className={`relative w-72 bg-black p-6 text-white shadow-2xl transition-transform duration-500
        motion-reduce:transition-none lg:w-96 lg:p-8 ${tamamlandi ? 'scale-105 rotate-0' : '-rotate-4'}`}
    >
      <Logo className="mx-auto -my-3 w-36 lg:-my-4 lg:w-64" />

      <p className="mt-4 line-clamp-2 text-2xl leading-tight font-semibold break-words lg:mt-6 lg:text-4xl">
        {adSoyad || 'Adın soyadın'}
      </p>
      <p className="mt-2 text-vurgu lg:min-h-14 lg:text-xl">{form.bolum || alan || 'Bölümünü seç'}</p>

      {/* Kartın altındaki renkli çizgi */}
      <div className="absolute inset-x-0 bottom-0 h-2 bg-vurgu transition-colors duration-500" />
    </div>
  )
}
