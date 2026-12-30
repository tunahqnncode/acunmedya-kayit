import { findPrice, DEPOSIT_PERCENT } from '../data/courses'

// 45000 -> 45.000 TL
function formatPrice(amount) {
  return `${amount.toLocaleString('tr-TR')} TL`
}

// Shows the price of the selected course after the registration is completed
export default function PaymentSummary({ courseName }) {
  const total = findPrice(courseName)
  const deposit = (total * DEPOSIT_PERCENT) / 100
  const remaining = total - deposit

  return (
    <div className="mt-8">
      <dl className="border-2 border-neutral-600 text-lg">
        <div className="flex justify-between gap-4 px-5 py-4">
          <dt>Toplam ücret</dt>
          <dd className="font-semibold">{formatPrice(total)}</dd>
        </div>

        {/* Most important row: the amount to pay now, in the color of the field */}
        <div className="flex items-center justify-between gap-4 bg-accent px-5 py-4 text-black">
          <dt className="font-medium">Ön ödeme (%{DEPOSIT_PERCENT})</dt>
          <dd className="text-2xl font-semibold whitespace-nowrap sm:text-3xl">{formatPrice(deposit)}</dd>
        </div>

        <div className="flex justify-between gap-4 px-5 py-4">
          <dt>Kalan tutar</dt>
          <dd className="font-semibold">{formatPrice(remaining)}</dd>
        </div>
      </dl>

      <p className="mt-2 text-neutral-400">Ücretler örnektir, bu site bir ödev projesidir.</p>
    </div>
  )
}
