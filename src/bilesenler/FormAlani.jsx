// Bir başlık ve altındaki input'u birlikte gösterir.
// Kullanımı: <FormAlani baslik="Ad"> <input /> </FormAlani>
export default function FormAlani({ baslik, children }) {
  return (
    <label className="block">
      <span className="mb-1 block font-medium">{baslik}</span>
      {children}
    </label>
  )
}
