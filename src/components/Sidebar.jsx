import { LayoutDashboard } from 'lucide-react'
import Logo from './Logo.jsx'

export default function Sidebar() {
  return (
    <aside className="surface-night flex items-center gap-6 border-b-2 border-ink-600 px-4 py-3 lg:sticky lg:top-0 lg:h-screen lg:flex-col lg:items-stretch lg:gap-8 lg:border-b-0 lg:border-r-2 lg:px-5 lg:py-6">
      <a href="/" aria-label="NuVique dashboard home" className="shrink-0">
        <Logo height={28} />
      </a>
      <nav aria-label="Dashboard">
        <a
          href="#overview"
          aria-current="page"
          className="flex min-h-11 items-center gap-3 rounded-button bg-sun px-3 font-display text-sm font-bold text-ink"
        >
          <LayoutDashboard size={18} strokeWidth={2.25} aria-hidden="true" />
          Overview
        </a>
      </nav>
    </aside>
  )
}
