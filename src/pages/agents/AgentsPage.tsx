import { useState } from 'react'
import { Eye, ShieldCheck, Pause, Power, PowerOff, Trash2 } from 'lucide-react'
import StatusBadge from '../../components/ui/StatusBadge'
import Modal from '../../components/ui/Modal'
import { mockAgents } from '../../data/mockData'
import { getInitials } from '../../lib/utils'
import type { Agent } from '../../types'
import toast from 'react-hot-toast'

export default function AgentsPage() {
  const [agents, setAgents] = useState(mockAgents)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null)
  const [showDetail, setShowDetail] = useState(false)

  const filtered = agents.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(search.toLowerCase()) || a.email.toLowerCase().includes(search.toLowerCase()) || a.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === 'all' || a.verificationStatus === statusFilter || a.status === statusFilter
    return matchSearch && matchStatus
  })

  const updateAgent = (id: string, updates: Partial<Agent>) => {
    setAgents(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Agent Management</h1>
        <p className="text-sm text-slate-400 mt-1">{filtered.length} agents</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="input-field px-4" placeholder="Search agents..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'verified', 'pending', 'suspended'].map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold capitalize transition-all ${statusFilter === s ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' : 'bg-white/5 text-slate-400 border border-white/10 hover:bg-white/10'}`}
            >{s}</button>
          ))}
        </div>
      </div>

      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Agent</th>
                <th>Company</th>
                <th>Phone</th>
                <th>Verification</th>
                <th>Listings</th>
                <th>Fraud Flags</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(agent => (
                <tr key={agent.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                        {getInitials(agent.name)}
                      </div>
                      <div>
                        <p className="font-medium text-white text-sm">{agent.name}</p>
                        <p className="text-xs text-slate-500">{agent.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="text-sm text-slate-300">{agent.company}</td>
                  <td className="text-sm text-slate-400">{agent.phone}</td>
                  <td><StatusBadge status={agent.verificationStatus} /></td>
                  <td className="text-sm text-white font-semibold">{agent.activeListings}</td>
                  <td>
                    {agent.fraudFlags > 0 ? (
                      <span className="px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 text-xs font-bold border border-red-500/20">{agent.fraudFlags}</span>
                    ) : (
                      <span className="text-xs text-slate-600">0</span>
                    )}
                  </td>
                  <td><StatusBadge status={agent.status} /></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => { setSelectedAgent(agent); setShowDetail(true) }} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-blue-400 transition-all" title="View"><Eye size={14} /></button>
                      {agent.verificationStatus === 'pending' && (
                        <button onClick={() => { updateAgent(agent.id, { verificationStatus: 'verified' }); toast.success('Agent verified') }} className="p-1.5 rounded-lg hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 transition-all" title="Verify"><ShieldCheck size={14} /></button>
                      )}
                      {agent.status === 'active' ? (
                        <button onClick={() => { updateAgent(agent.id, { status: 'suspended' }); toast.success('Agent suspended') }} className="p-1.5 rounded-lg hover:bg-orange-500/20 text-slate-400 hover:text-orange-400 transition-all" title="Suspend"><Pause size={14} /></button>
                      ) : (
                        <button onClick={() => { updateAgent(agent.id, { status: 'active' }); toast.success('Agent activated') }} className="p-1.5 rounded-lg hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 transition-all" title="Activate"><Power size={14} /></button>
                      )}
                      <button onClick={() => { setAgents(prev => prev.filter(a => a.id !== agent.id)); toast.success('Agent deleted') }} className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all" title="Delete"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Agent Detail Modal */}
      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="Agent Profile" size="lg">
        {selectedAgent && (
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xl font-bold">{getInitials(selectedAgent.name)}</div>
              <div>
                <h3 className="text-lg font-bold text-white">{selectedAgent.name}</h3>
                <p className="text-sm text-slate-400">{selectedAgent.company}</p>
                <StatusBadge status={selectedAgent.verificationStatus} size="sm" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[['Email', selectedAgent.email], ['Phone', selectedAgent.phone], ['License', selectedAgent.licenseNumber], ['Joined', new Date(selectedAgent.joinedAt).toLocaleDateString()]].map(([l, v]) => (
                <div key={String(l)} className="p-3 rounded-xl bg-white/5">
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{l}</p>
                  <p className="text-sm font-medium text-white">{String(v)}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-3">Statistics</p>
              <div className="grid grid-cols-3 gap-3">
                {[['Total Listings', selectedAgent.totalListings], ['Active Listings', selectedAgent.activeListings], ['Views', selectedAgent.views.toLocaleString()], ['Inquiries', selectedAgent.inquiries], ['Conversion', `${selectedAgent.conversionRate}%`], ['Response Time', selectedAgent.responseTime]].map(([l, v]) => (
                  <div key={String(l)} className="p-3 rounded-xl bg-white/5 text-center">
                    <p className="text-lg font-bold text-white">{String(v)}</p>
                    <p className="text-[10px] text-slate-500 uppercase">{l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
