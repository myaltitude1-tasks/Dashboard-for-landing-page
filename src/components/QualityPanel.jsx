import { quality } from '../data/sample.js'

export default function QualityPanel() {
  return (
    <section aria-labelledby="quality-title" className="card-night bg-bundle-night p-5 text-on-night">
      <h2 id="quality-title" className="!text-xl !tracking-normal !text-on-night">Data quality</h2>
      <ul className="mt-5 grid gap-5">
        {quality.map(({ label, value }) => (
          <li key={label}>
            <div className="flex items-baseline justify-between font-display text-sm font-bold">
              <span>{label}</span>
              <span className="tabular">{value}%</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full border-2 border-ink-600 bg-ink" aria-hidden="true">
              <div className="h-full bg-sun" style={{ width: `${value}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
