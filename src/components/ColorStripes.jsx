import { fields } from '../data/courses'

// Draws a slanted color stripe for each field. The selected field's stripe grows.
export default function ColorStripes({ selectedField }) {
  return (
    <div className="absolute inset-y-0 -inset-x-1/3 flex -skew-x-12" aria-hidden="true">
      {fields.map((field) => (
        <div
          key={field.name}
          className="basis-0 transition-[flex-grow] duration-700 ease-out motion-reduce:transition-none"
          style={{
            backgroundColor: field.color,
            flexGrow: field.name === selectedField ? 6 : 1,
          }}
        />
      ))}
    </div>
  )
}
