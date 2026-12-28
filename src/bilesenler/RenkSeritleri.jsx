import { egitimler } from '../veri/egitimler'

// Her alan için eğik bir renk şeridi çizer. Seçilen alanın şeridi genişler.
export default function RenkSeritleri({ seciliAlan }) {
  return (
    <div className="absolute inset-y-0 -inset-x-1/3 flex -skew-x-12" aria-hidden="true">
      {egitimler.map((egitim) => (
        <div
          key={egitim.alan}
          className="basis-0 transition-[flex-grow] duration-700 ease-out motion-reduce:transition-none"
          style={{
            backgroundColor: egitim.renk,
            flexGrow: egitim.alan === seciliAlan ? 6 : 1,
          }}
        />
      ))}
    </div>
  )
}
