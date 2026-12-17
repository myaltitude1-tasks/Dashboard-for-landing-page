import Sidebar from './components/Sidebar.jsx'
import StatTile from './components/StatTile.jsx'
import RunsTable from './components/RunsTable.jsx'
import QualityPanel from './components/QualityPanel.jsx'
import { stats } from './data/sample.js'

export default function App() {
  return (
    <div className="min-h-screen bg-concrete lg:grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <Sidebar />
      <main id="overview" className="min-w-0 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h1 className="mt-3 !text-4xl sm:!text-5xl">Overview</h1>
          </div>
          <span className="chip bg-sun text-ink">Sample data</span>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatTile key={stat.id} {...stat} />
          ))}
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <RunsTable />
          <QualityPanel />
        </div>
      </main>
    </div>
  )
}
