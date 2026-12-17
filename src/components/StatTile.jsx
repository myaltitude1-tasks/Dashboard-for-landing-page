import { Database, History, ListChecks, Workflow } from 'lucide-react'

const icons = { Database, History, ListChecks, Workflow }

// Stage modifiers live in src/styles/tokens.css (.tile-extract, .tile-transform, .tile-validate, .tile-load).
const tileClass = {
  extract: 'tile-extract',
  transform: 'tile-transform',
  validate: 'tile-validate',
  load: 'tile-load',
}

export default function StatTile({ label, value, stage, icon }) {
  const Icon = icons[icon]
  return (
    <div className="card-line flex items-center gap-4 p-5">
      <span className={`tile ${tileClass[stage]} shrink-0`} aria-hidden="true">
        <Icon size={23} strokeWidth={1.9} />
      </span>
      <div>
        <p className="stat-number tabular !text-4xl">{value}</p>
        <p className="text-sm font-semibold text-muted">{label}</p>
      </div>
    </div>
  )
}
