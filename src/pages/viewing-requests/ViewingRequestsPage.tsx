import { useState } from 'react'
import { Eye, Check, X, Calendar, RotateCcw } from 'lucide-react'
import StatusBadge from '../../components/ui/StatusBadge'
import Modal from '../../components/ui/Modal'
import { mockViewingRequests } from '../../data/mockData'
import type { ViewingRequest } from '../../types'
import toast from 'react-hot-toast'

export default function ViewingRequestsPage() {
  const [requests, setRequests] = useState(mockViewingRequests)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedReq, setSelectedReq] = useState<ViewingRequest | null>(null)

  const filtered = requests.filter(r => {
    const matchSearch = r.propertyTitle.toLowerCase().includes(search.toLowerCase()) || r.seekerName.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || r.status === statusFilter
    return matchSearch && matchStatus
  })

  const updateStatus = (id: string, status: ViewingRequest['status']) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r))
    toast.success(`Request ${status}`)
  }

  const statuses = ['all', 'pending', 'approved', 'rejected', 'rescheduled', 'completed', 'cancelled']

  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-white">Viewing Requests</h1><p className="text-sm text-slate-400 mt-1">{filtered.length} requests</p></div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="input-field px-4" placeholder="Search requests..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {statuses.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${statusFilter === s ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'}`}>{s}</button>
          ))}
        </div>
      </div>
      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>ID</th><th>Property</th><th>Seeker</th><th>Agent</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(req => (
                <tr key={req.id}>
                  <td className="font-mono text-xs text-slate-400">{req.id}</td>
                  <td className="text-sm text-white font-medium max-w-[200px] truncate">{req.propertyTitle}</td>
                  <td className="text-sm text-slate-300">{req.seekerName}</td>
                  <td className="text-sm text-slate-300">{req.agentName}</td>
                  <td className="text-sm text-slate-400">{req.date}</td>
                  <td className="text-sm text-slate-400">{req.time}</td>
                  <td><StatusBadge status={req.status} /></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => setSelectedReq(req)} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-blue-400 transition-all"><Eye size={14} /></button>
                      {req.status === 'pending' && (<>
                        <button onClick={() => updateStatus(req.id, 'approved')} className="p-1.5 rounded-lg hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 transition-all"><Check size={14} /></button>
                        <button onClick={() => updateStatus(req.id, 'rejected')} className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all"><X size={14} /></button>
                      </>)}
                      <button onClick={() => updateStatus(req.id, 'rescheduled')} className="p-1.5 rounded-lg hover:bg-amber-500/20 text-slate-400 hover:text-amber-400 transition-all"><RotateCcw size={14} /></button>
                      <button onClick={() => updateStatus(req.id, 'cancelled')} className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all"><X size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal isOpen={!!selectedReq} onClose={() => setSelectedReq(null)} title="Request Details" size="md">
        {selectedReq && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {[['Request ID', selectedReq.id], ['Property', selectedReq.propertyTitle], ['Seeker', selectedReq.seekerName], ['Agent', selectedReq.agentName], ['Date', selectedReq.date], ['Time', selectedReq.time]].map(([l, v]) => (
                <div key={String(l)} className="p-3 rounded-xl bg-white/5"><p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{l}</p><p className="text-sm font-semibold text-white">{String(v)}</p></div>
              ))}
            </div>
            <div className="flex items-center gap-2"><span className="text-sm text-slate-400">Status:</span><StatusBadge status={selectedReq.status} /></div>
            <div className="flex gap-2 pt-4 border-t border-white/10">
              <button onClick={() => { updateStatus(selectedReq.id, 'approved'); setSelectedReq(null) }} className="btn btn-success btn-sm">Force Approve</button>
              <button onClick={() => { updateStatus(selectedReq.id, 'rejected'); setSelectedReq(null) }} className="btn btn-danger btn-sm">Force Reject</button>
              <button onClick={() => setSelectedReq(null)} className="btn btn-ghost btn-sm ml-auto">Close</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
