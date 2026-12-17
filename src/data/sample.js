// Illustrative sample data only. Replace with real data when the dashboard is connected to something.
export const stats = [
  { id: 'sources', label: 'Data sources', value: 12, stage: 'extract', icon: 'Database' },
  { id: 'pipelines', label: 'Pipelines', value: 8, stage: 'transform', icon: 'Workflow' },
  { id: 'rules', label: 'Rules', value: 31, stage: 'validate', icon: 'ListChecks' },
  { id: 'runs', label: 'Runs today', value: 46, stage: 'load', icon: 'History' },
]

export const runs = [
  { time: '06:00', pipeline: 'orders_daily', status: 'success', label: 'Success' },
  { time: '05:40', pipeline: 'crm_contacts_sync', status: 'success', label: 'Success' },
  { time: '05:15', pipeline: 'inventory_snapshot', status: 'warning', label: 'Warning' },
  { time: '04:50', pipeline: 'billing_events', status: 'failed', label: 'Failed' },
  { time: '04:05', pipeline: 'web_sessions_rollup', status: 'running', label: 'Running' },
]

export const quality = [
  { label: 'Completeness', value: 98 },
  { label: 'Consistency', value: 96 },
  { label: 'Timeliness', value: 93 },
  { label: 'Uniqueness', value: 99 },
]
