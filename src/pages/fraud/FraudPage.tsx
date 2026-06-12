import { useState } from 'react'
import { Search, Eye, Pause, ShieldOff, CheckCircle, XCircle, AlertTriangle } from 'lucide-react'
import StatusBadge from '../../components/ui/StatusBadge'
import Modal from '../../components/ui/Modal'
import { mockFraudCases } from '../../data/mockData'
import { formatDateTime } from '../../lib/utils'
import type { FraudCase } from '../../types'
import toast from 'react-hot-toast'

const reasonLabels: Record<string, string> = {
  fake_property: '🏚️ Fake Property',
  duplicate_property: '📋 Duplicate Property',
  misleading_info: '⚠️ Misleading Info',
  fake_agent: '🎭 Fake Agent',
  spam_activity: '📧 Spam Activity',
}

export default function FraudPage() {
  const [cases, setCases] = useState(mockFraudCases)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedCase, setSelectedCase] = useState<FraudCase | null>(null)

  const filtered = cases.filter(c => {
    const matchSearch = c.agentName.toLowerCase().includes(search.toLowerCase()) || (c.listingTitle || '').toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || c.status === statusFilter
    return matchSearch && matchStatus
  })

  const updateCase = (id: string, status: FraudCase['status']) => {
    setCases(prev => prev.map(c => c.id === id ? { ...c, status } : c))
    toast.success(`Case ${status}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center"><AlertTriangle size={20} className="text-red-400" /></div>
        <div><h1 className="text-2xl font-bold text-white">Fraud Management</h1><p className="text-sm text-slate-400 mt-1">{cases.filter(c => c.status === 'open' || c.status === 'investigating').length} active cases</p></div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[['Open', cases.filter(c => c.status === 'open').length, 'bg-orange-500/15 text-orange-400 border-orange-500/20'],
          ['Investigating', cases.filter(c => c.status === 'investigating').length, 'bg-amber-500/15 text-amber-400 border-amber-500/20'],
          ['Resolved', cases.filter(c => c.status === 'resolved').length, 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20'],
          ['Dismissed', cases.filter(c => c.status === 'dismissed').length, 'bg-slate-500/15 text-slate-400 border-slate-500/20']
        ].map(([label, count, cls]) => (
          <div key={String(label)} className={`p-4 rounded-xl border ${cls} text-center`}>
            <p className="text-2xl font-bold">{String(count)}</p>
            <p className="text-xs uppercase tracking-wider mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="input-field px-4" placeholder="Search fraud cases..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'open', 'investigating', 'resolved', 'dismissed'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${statusFilter === s ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'}`}>{s}</button>
          ))}
        </div>
      </div>

      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>ID</th><th>Listing</th><th>Agent</th><th>Reason</th><th>Reported</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td className="font-mono text-xs text-slate-400">{c.id}</td>
                  <td className="text-sm text-white">{c.listingTitle || '—'}</td>
                  <td className="text-sm text-slate-300">{c.agentName}</td>
                  <td className="text-xs">{reasonLabels[c.reason]}</td>
                  <td className="text-xs text-slate-500">{formatDateTime(c.reportDate)}</td>
                  <td><StatusBadge status={c.status} /></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setSelectedCase(c)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-blue-400 transition-all"><Eye size={14} /></button>
                      {c.status === 'open' && <button onClick={() => updateCase(c.id, 'investigating')} className="p-1.5 rounded-lg hover:bg-amber-500/20 text-slate-400 hover:text-amber-400 transition-all" title="Investigate"><Search size={14} /></button>}
                      <button onClick={() => updateCase(c.id, 'resolved')} className="p-1.5 rounded-lg hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 transition-all" title="Resolve"><CheckCircle size={14} /></button>
                      <button onClick={() => updateCase(c.id, 'dismissed')} className="p-1.5 rounded-lg hover:bg-slate-500/20 text-slate-400 hover:text-slate-300 transition-all" title="Dismiss"><XCircle size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={!!selectedCase} onClose={() => setSelectedCase(null)} title="Fraud Case Details" size="lg">
        {selectedCase && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[['Case ID', selectedCase.id], ['Agent', selectedCase.agentName], ['Listing', selectedCase.listingTitle || 'N/A'], ['Reason', reasonLabels[selectedCase.reason]], ['Reported By', selectedCase.reportedBy], ['Date', formatDateTime(selectedCase.reportDate)]].map(([l, v]) => (
                <div key={String(l)} className="p-3 rounded-xl bg-white/5"><p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{l}</p><p className="text-sm font-semibold text-white">{String(v)}</p></div>
              ))}
            </div>
            <div><p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Description</p><p className="text-sm text-slate-300 p-3 rounded-xl bg-white/5">{selectedCase.description}</p></div>
            <div className="flex gap-2 pt-4 border-t border-white/10">
              <button onClick={() => { updateCase(selectedCase.id, 'investigating'); setSelectedCase(null) }} className="btn btn-primary btn-sm">Investigate</button>
              <button onClick={() => { toast.success('Listing suspended'); setSelectedCase(null) }} className="btn btn-danger btn-sm">Suspend Listing</button>
              <button onClick={() => { toast.success('Agent suspended'); setSelectedCase(null) }} className="btn btn-danger btn-sm">Suspend Agent</button>
              <button onClick={() => { updateCase(selectedCase.id, 'resolved'); setSelectedCase(null) }} className="btn btn-success btn-sm">Resolve</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
