import { fields } from '../data/courses'

// First a field is selected (Televizyon, Yazılım...), then a course of that field
export default function CourseSelector({ fieldName, courseName, onFieldChange, onCourseChange }) {
  const selectedField = fields.find((field) => field.name === fieldName)

  return (
    <>
      <fieldset>
        <legend className="mb-2 font-medium">Alan</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {fields.map((field) => (
            <label
              key={field.name}
              style={{ backgroundColor: field.color }}
              className={`relative cursor-pointer px-3 pt-8 pb-2 text-lg font-semibold text-black transition
                hover:-translate-y-1 has-focus-visible:outline-3 has-focus-visible:outline-offset-4
                has-focus-visible:outline-white motion-reduce:transition-none
                ${fieldName && fieldName !== field.name ? 'opacity-70 hover:opacity-100' : ''}`}
            >
              <input
                type="radio"
                name="field"
                className="absolute top-3 right-3 size-5 accent-black [color-scheme:light]"
                checked={fieldName === field.name}
                onChange={() => onFieldChange(field.name)}
                required
              />
              {field.name}
            </label>
          ))}
        </div>
      </fieldset>

      {/* sm:min-h-52 keeps space for the longest list, so the form does not jump */}
      <fieldset className="sm:min-h-52">
        <legend className="mb-2 font-medium">Bölüm</legend>

        {!selectedField && <p className="text-neutral-400">Bölümleri görmek için önce alan seç.</p>}

        {/* Two columns, all boxes have the same height (auto-rows-fr) */}
        <div className="grid auto-rows-fr gap-2 sm:grid-cols-2">
          {selectedField?.courses.map((course) => (
            <label
              key={course.name}
              className="relative flex min-h-12 cursor-pointer items-center border-2 border-neutral-600
                bg-neutral-900 px-4 py-1 leading-tight transition-colors hover:border-accent
                has-checked:border-accent has-checked:bg-accent has-checked:font-medium has-checked:text-black
                has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-white"
            >
              {/* The radio is invisible, the whole box is clickable */}
              <input
                type="radio"
                name="course"
                className="absolute inset-0 cursor-pointer opacity-0"
                checked={courseName === course.name}
                onChange={() => onCourseChange(course.name)}
                required
              />
              {course.name}
            </label>
          ))}
        </div>
      </fieldset>
    </>
  )
}
