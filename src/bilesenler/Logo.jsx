// clip-path, logo resminin kenarındaki ince açık renkli çizgiyi keser
export default function Logo({ className }) {
  return (
    <img
      src="/logo.png"
      alt="İstanbul Nişantaşı Üniversitesi Acunmedya Akademi"
      className={`[clip-path:inset(2%)] ${className}`}
    />
  )
}
