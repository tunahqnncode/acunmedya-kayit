import Logo from './Logo'

// Card that shows the form values live while the user is typing
export default function StudentCard({ form, fieldName, completed }) {
  const fullName = `${form.firstName} ${form.lastName}`.trim()

  return (
    <div
      className={`relative w-72 bg-black p-6 text-white shadow-2xl transition-transform duration-500
        motion-reduce:transition-none lg:w-96 lg:p-8 ${completed ? 'scale-105 rotate-0' : '-rotate-4'}`}
    >
      <Logo className="mx-auto -my-3 w-36 lg:-my-4 lg:w-64" />

      <p className="mt-4 line-clamp-2 text-2xl leading-tight font-semibold break-words lg:mt-6 lg:text-4xl">
        {fullName || 'Adın soyadın'}
      </p>
      <p className="mt-2 text-accent lg:min-h-14 lg:text-xl">{form.course || fieldName || 'Bölümünü seç'}</p>

      {/* Colored line at the bottom of the card */}
      <div className="absolute inset-x-0 bottom-0 h-2 bg-accent transition-colors duration-500" />
    </div>
  )
}
