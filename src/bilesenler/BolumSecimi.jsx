import { egitimler } from '../veri/egitimler'

// Önce alan (Televizyon, Yazılım...), sonra o alanın bölümü seçilir
export default function BolumSecimi({ alan, bolum, alanSec, bolumSec }) {
  const seciliEgitim = egitimler.find((egitim) => egitim.alan === alan)

  return (
    <>
      <fieldset>
        <legend className="mb-2 font-medium">Alan</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {egitimler.map((egitim) => (
            <label
              key={egitim.alan}
              style={{ backgroundColor: egitim.renk }}
              className={`relative cursor-pointer px-3 pt-8 pb-2 text-lg font-semibold text-black transition
                hover:-translate-y-1 has-focus-visible:outline-3 has-focus-visible:outline-offset-4
                has-focus-visible:outline-white motion-reduce:transition-none
                ${alan && alan !== egitim.alan ? 'opacity-70 hover:opacity-100' : ''}`}
            >
              <input
                type="radio"
                name="alan"
                className="absolute top-3 right-3 size-5 accent-black [color-scheme:light]"
                checked={alan === egitim.alan}
                onChange={() => alanSec(egitim.alan)}
                required
              />
              {egitim.alan}
            </label>
          ))}
        </div>
      </fieldset>

      {/* sm:min-h-52: en kalabalık alan kadar yer ayırır, böylece alan değişince form zıplamaz */}
      <fieldset className="sm:min-h-52">
        <legend className="mb-2 font-medium">Bölüm</legend>

        {!seciliEgitim && <p className="text-neutral-400">Bölümleri görmek için önce alan seç.</p>}

        {/* Bölümler iki sütunda, hepsi aynı yükseklikte (auto-rows-fr) */}
        <div className="grid auto-rows-fr gap-2 sm:grid-cols-2">
          {seciliEgitim?.bolumler.map((secenek) => (
            <label
              key={secenek.ad}
              className="relative flex min-h-12 cursor-pointer items-center border-2 border-neutral-600
                bg-neutral-900 px-4 py-1 leading-tight transition-colors hover:border-vurgu
                has-checked:border-vurgu has-checked:bg-vurgu has-checked:font-medium has-checked:text-black
                has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
            >
              {/* Yuvarlak radio görünmez, bütün kutu tıklanabilir */}
              <input
                type="radio"
                name="bolum"
                className="absolute inset-0 cursor-pointer opacity-0"
                checked={bolum === secenek.ad}
                onChange={() => bolumSec(secenek.ad)}
                required
              />
              {secenek.ad}
            </label>
          ))}
        </div>
      </fieldset>
    </>
  )
}
