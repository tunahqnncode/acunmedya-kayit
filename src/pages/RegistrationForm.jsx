import { useState } from 'react'
import { supabase, NO_CONNECTION_MESSAGE } from '../supabase'
import { fields } from '../data/courses'
import FormField from '../components/FormField'
import CourseSelector from '../components/CourseSelector'
import PaymentSummary from '../components/PaymentSummary'
import StudentCard from '../components/StudentCard'
import ColorStripes from '../components/ColorStripes'

// These names are the same as the "name" of the inputs below
const emptyForm = { firstName: '', lastName: '', email: '', age: '', address: '', course: '' }

export default function RegistrationForm() {
  const [form, setForm] = useState(emptyForm)
  const [fieldName, setFieldName] = useState('') // Televizyon, Gastronomi, Dijital or Yazılım
  const [submitting, setSubmitting] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Updates only the value of the input that changed
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // When the field changes, clear the course of the old field
  function handleFieldChange(newFieldName) {
    setFieldName(newFieldName)
    setForm({ ...form, course: '' })
  }

  async function handleSubmit(e) {
    e.preventDefault() // stops the page from reloading
    setErrorMessage('')

    if (!supabase) {
      setErrorMessage(NO_CONNECTION_MESSAGE)
      return
    }

    // Left side: column name in the database. Right side: value from the form.
    const newRegistration = {
      ad: form.firstName.trim(),
      soyad: form.lastName.trim(),
      email: form.email.trim(),
      yas: Number(form.age),
      adres: form.address.trim(),
      bolum: form.course,
    }

    if (!newRegistration.ad || !newRegistration.soyad || !newRegistration.adres) {
      setErrorMessage('Ad, soyad ve adres boş bırakılamaz.')
      return
    }

    // Add the registration to the "kayitlar" table in Supabase
    setSubmitting(true)
    const { error } = await supabase.from('kayitlar').insert(newRegistration)
    setSubmitting(false)

    if (error) {
      console.error(error)
      setErrorMessage('Kayıt gönderilemedi. İnternet bağlantını kontrol edip tekrar dene.')
      return
    }

    setCompleted(true)
  }

  function startNewRegistration() {
    setForm(emptyForm)
    setFieldName('')
    setCompleted(false)
  }

  // The color of the selected field (--accent) is used by the button, card and inputs
  const selectedField = fields.find((field) => field.name === fieldName)
  const accentStyle = selectedField ? { '--accent': selectedField.color } : {}

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[5fr_6fr]" style={accentStyle}>
      {/* Left side: color stripes and live student card */}
      <aside className="relative flex items-center justify-center overflow-hidden py-10 lg:sticky lg:top-0 lg:h-screen">
        <ColorStripes selectedField={fieldName} />
        <StudentCard form={form} fieldName={fieldName} completed={completed} />
      </aside>

      {/* Right side: form or success message */}
      <main className="flex items-center px-6 py-8 lg:px-16 lg:py-6">
        <div className="mx-auto w-full max-w-xl">
          {completed ? (
            <div role="status">
              <h1 className="text-5xl leading-tight font-semibold break-words lg:text-6xl">
                Kaydın alındı, {form.firstName.trim()}.
              </h1>
              <p className="mt-3 text-lg text-neutral-300">Seçtiğin bölüm: {form.course}</p>
              <PaymentSummary courseName={form.course} />
              <button className="button mt-8" onClick={startNewRegistration}>Yeni kayıt yap</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h1 className="mb-6 text-5xl font-semibold">Akademiye kaydol</h1>

              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Ad">
                  <input className="input" name="firstName" autoComplete="given-name" maxLength={100}
                    value={form.firstName} onChange={handleChange} required />
                </FormField>

                <FormField label="Soyad">
                  <input className="input" name="lastName" autoComplete="family-name" maxLength={100}
                    value={form.lastName} onChange={handleChange} required />
                </FormField>
              </div>

              <div className="grid gap-5 sm:grid-cols-[1fr_7rem]">
                <FormField label="E-posta">
                  <input className="input" name="email" type="email" autoComplete="email" maxLength={200}
                    value={form.email} onChange={handleChange} required />
                </FormField>

                <FormField label="Yaş">
                  <input className="input" name="age" type="number" min="1" max="120"
                    value={form.age} onChange={handleChange} required />
                </FormField>
              </div>

              <FormField label="Adres">
                <textarea className="input" name="address" rows="2" autoComplete="street-address" maxLength={500}
                  value={form.address} onChange={handleChange} required />
              </FormField>

              <CourseSelector
                fieldName={fieldName}
                courseName={form.course}
                onFieldChange={handleFieldChange}
                onCourseChange={(course) => setForm({ ...form, course })}
              />

              {errorMessage && <p role="alert" className="text-red-400">{errorMessage}</p>}

              <button className="button w-full" disabled={submitting}>
                {submitting ? 'Gönderiliyor...' : 'Kaydı gönder'}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  )
}
