import { runs } from '../data/sample.js'
import { statusStyles } from '../data/statusStyles.js'

export default function RunsTable() {
  return (
    <section aria-labelledby="runs-title" className="card-line overflow-hidden">
      <div className="border-b-2 border-ink px-5 py-4">
        <h2 id="runs-title" className="!text-xl !tracking-normal">Recent runs</h2>
      </div>
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Recent runs (scrolls sideways on small screens)">
        <table className="w-full min-w-[420px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-rule bg-concrete">
              {['Time', 'Pipeline', 'Status'].map((column) => (
                <th key={column} scope="col" className="px-5 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-ink">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {runs.map(({ time, pipeline, status, label }) => (
              <tr key={pipeline} className="border-b border-rule last:border-b-0">
                <td className="tabular px-5 py-3 font-semibold text-ink">{time}</td>
                <td className="px-5 py-3 text-body">{pipeline}</td>
                <td className="px-5 py-3">
                  <span className={`chip ${statusStyles[status]}`}>{label}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
