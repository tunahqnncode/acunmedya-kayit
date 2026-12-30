import { useEffect, useState } from 'react'
import { supabase } from '../supabase'
import { fields, findField } from '../data/courses'

const tableHeaders = ['Ad soyad', 'E-posta', 'Yaş', 'Adres', 'Bölüm', 'Kayıt tarihi']

// Database columns are Turkish. "firstName:ad" means: get "ad", name it "firstName".
const columns = 'id, firstName:ad, lastName:soyad, email, age:yas, address:adres, course:bolum, createdAt:created_at'

export default function RegistrationTable() {
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  async function fetchRegistrations() {
    setLoading(true)
    setErrorMessage('')

    // Newest first. Supabase returns at most 1000 rows at once.
    const { data, error } = await supabase
      .from('kayitlar')
      .select(columns)
      .order('created_at', { ascending: false })

    if (error) {
      console.error(error)
      setErrorMessage('Kayıtlar getirilemedi. Yenile butonuyla tekrar dene.')
    } else {
      setRegistrations(data)
    }
    setLoading(false)
  }

  // Fetch the registrations when the table first opens
  useEffect(() => {
    fetchRegistrations()
  }, [])

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-4xl font-semibold">Kayıtlar ({registrations.length})</h1>
        <button className="button" onClick={fetchRegistrations} disabled={loading}>
          {loading ? 'Yükleniyor...' : 'Yenile'}
        </button>
      </div>

      {/* Number of registrations in each field */}
      <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {fields.map((field) => (
          <div key={field.name} className="p-4 text-black" style={{ backgroundColor: field.color }}>
            <p className="text-5xl font-semibold">
              {registrations.filter((registration) => findField(registration.course)?.name === field.name).length}
            </p>
            <p className="text-lg font-medium">{field.name}</p>
          </div>
        ))}
      </div>

      {errorMessage && <p role="alert" className="text-red-400">{errorMessage}</p>}

      {!errorMessage && !loading && registrations.length === 0 && (
        <p className="text-lg text-neutral-300">
          Gösterilecek kayıt yok. Form doldurulduysa, giriş yaptığın mailin schema.sql
          dosyasındaki yönetici maili ile aynı olduğunu kontrol et.
        </p>
      )}

      {registrations.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-4xl text-left">
            <thead className="border-b-2 border-white">
              <tr>
                {tableHeaders.map((header) => (
                  <th key={header} className="px-3 py-3 font-medium">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {registrations.map((registration) => (
                <tr key={registration.id} className="border-b border-neutral-700 align-top hover:bg-neutral-900">
                  <td className="px-3 py-3 font-medium">{registration.firstName} {registration.lastName}</td>
                  <td className="px-3 py-3">{registration.email}</td>
                  <td className="px-3 py-3">{registration.age}</td>
                  <td className="max-w-xs px-3 py-3 break-words">{registration.address}</td>
                  <td className="px-3 py-3">
                    <span
                      className="inline-block px-2 text-black"
                      style={{ backgroundColor: findField(registration.course)?.color ?? '#ffffff' }}
                    >
                      {registration.course}
                    </span>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {new Date(registration.createdAt).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' })}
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
