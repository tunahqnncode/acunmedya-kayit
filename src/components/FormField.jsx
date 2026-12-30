// Shows a label with its input below.
// Usage: <FormField label="Ad"> <input /> </FormField>
export default function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1 block font-medium">{label}</span>
      {children}
    </label>
  )
}
