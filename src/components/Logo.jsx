// clip-path cuts the thin light line at the edge of the logo image
export default function Logo({ className }) {
  return (
    <img
      src="/logo.png"
      alt="İstanbul Nişantaşı Üniversitesi Acunmedya Akademi"
      className={`[clip-path:inset(2%)] ${className}`}
    />
  )
}
