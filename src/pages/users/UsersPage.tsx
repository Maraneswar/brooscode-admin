import { useState } from 'react'
import { Eye, Ban, Unlock, Trash2 } from 'lucide-react'
import StatusBadge from '../../components/ui/StatusBadge'
import Modal from '../../components/ui/Modal'
import { mockSeekers } from '../../data/mockData'
import { formatDate, getInitials } from '../../lib/utils'
import type { Seeker } from '../../types'
import toast from 'react-hot-toast'

export default function UsersPage() {
  const [users, setUsers] = useState(mockSeekers)
  const [search, setSearch] = useState('')
  const [selectedUser, setSelectedUser] = useState<Seeker | null>(null)
  const [showDetail, setShowDetail] = useState(false)

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">User Management</h1>
        <p className="text-sm text-slate-400 mt-1">{filtered.length} seekers/users</p>
      </div>
      <div className="relative max-w-md">
        <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="input-field px-4" placeholder="Search users..." />
      </div>
      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>User</th><th>Phone</th><th>Registered</th><th>Favorites</th><th>Viewing Requests</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold shrink-0">{getInitials(user.name)}</div>
                      <div><p className="font-medium text-white text-sm">{user.name}</p><p className="text-xs text-slate-500">{user.email}</p></div>
                    </div>
                  </td>
                  <td className="text-sm text-slate-400">{user.phone}</td>
                  <td className="text-xs text-slate-500">{formatDate(user.registrationDate)}</td>
                  <td className="text-sm text-white font-semibold">{user.favoritesCount}</td>
                  <td className="text-sm text-white font-semibold">{user.viewingRequests}</td>
                  <td><StatusBadge status={user.status} /></td>
                  <td>
                    <div className="flex items-center gap-1">
                      <button onClick={() => { setSelectedUser(user); setShowDetail(true) }} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-blue-400 transition-all" title="View"><Eye size={14} /></button>
                      {user.status === 'active' ? (
                        <button onClick={() => { setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: 'blocked' as const } : u)); toast.success('User blocked') }} className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all" title="Block"><Ban size={14} /></button>
                      ) : (
                        <button onClick={() => { setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: 'active' as const } : u)); toast.success('User unblocked') }} className="p-1.5 rounded-lg hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 transition-all" title="Unblock"><Unlock size={14} /></button>
                      )}
                      <button onClick={() => { setUsers(prev => prev.filter(u => u.id !== user.id)); toast.success('User deleted') }} className="p-1.5 rounded-lg hover:bg-red-500/20 text-slate-400 hover:text-red-400 transition-all" title="Delete"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="User Profile" size="md">
        {selectedUser && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-lg font-bold">{getInitials(selectedUser.name)}</div>
              <div><h3 className="text-lg font-bold text-white">{selectedUser.name}</h3><p className="text-sm text-slate-400">{selectedUser.email}</p></div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[['Phone', selectedUser.phone], ['Registered', formatDate(selectedUser.registrationDate)], ['Favorites', selectedUser.favoritesCount], ['Viewing Requests', selectedUser.viewingRequests]].map(([l, v]) => (
                <div key={String(l)} className="p-3 rounded-xl bg-white/5"><p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{l}</p><p className="text-sm font-semibold text-white">{String(v)}</p></div>
              ))}
            </div>
            {selectedUser.savedProperties.length > 0 && (
              <div><p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Saved Properties</p><div className="flex flex-wrap gap-2">{selectedUser.savedProperties.map(p => (<span key={p} className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">{p}</span>))}</div></div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
