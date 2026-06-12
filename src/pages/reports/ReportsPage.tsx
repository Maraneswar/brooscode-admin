import { FileText, Download } from 'lucide-react'
import toast from 'react-hot-toast'

const reports = [
  { id: 1, name: 'Listing Report', desc: 'Complete listing analytics with status breakdown', icon: '🏠', color: 'from-blue-500/20 to-blue-600/10' },
  { id: 2, name: 'Agent Report', desc: 'Agent performance metrics and verification status', icon: '👨‍💼', color: 'from-purple-500/20 to-purple-600/10' },
  { id: 3, name: 'User Report', desc: 'Seeker activity, registrations and engagement', icon: '👥', color: 'from-cyan-500/20 to-cyan-600/10' },
  { id: 4, name: 'Revenue Report', desc: 'Subscription revenue and payment history', icon: '💰', color: 'from-emerald-500/20 to-emerald-600/10' },
  { id: 5, name: 'Fraud Report', desc: 'Fraud cases, investigations and resolutions', icon: '🚨', color: 'from-red-500/20 to-red-600/10' },
  { id: 6, name: 'Viewing Report', desc: 'Property viewing requests and completion rates', icon: '📅', color: 'from-amber-500/20 to-amber-600/10' },
]

const formats = ['PDF', 'Excel', 'CSV']

export default function ReportsPage() {
  const handleExport = (name: string, format: string) => {
    toast.success(`Exporting ${name} as ${format}...`)
  }

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Reports</h1><p className="text-sm text-slate-400 mt-1">Generate and export platform reports</p></div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map(report => (
          <div key={report.id} className="glass-card p-6 space-y-4 group">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${report.color} flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>{report.icon}</div>
              <div><h3 className="text-base font-semibold text-white">{report.name}</h3><p className="text-xs text-slate-400">{report.desc}</p></div>
            </div>
            <div className="flex gap-2 pt-3 border-t border-white/5">
              {formats.map(fmt => (
                <button key={fmt} onClick={() => handleExport(report.name, fmt)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-all">
                  <Download size={12} /> {fmt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
