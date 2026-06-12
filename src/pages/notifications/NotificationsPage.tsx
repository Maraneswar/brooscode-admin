import { useState } from 'react'
import { Plus, Send, Clock, Eye } from 'lucide-react'
import StatusBadge from '../../components/ui/StatusBadge'
import Modal from '../../components/ui/Modal'
import { mockNotifications } from '../../data/mockData'
import { formatDateTime } from '../../lib/utils'
import type { Notification } from '../../types'
import toast from 'react-hot-toast'

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [showCreate, setShowCreate] = useState(false)
  const [newNotif, setNewNotif] = useState({ title: '', message: '', type: 'system' as Notification['type'], target: 'all' as Notification['target'] })

  const handleCreate = () => {
    const notif: Notification = { id: `NTF-${Date.now()}`, ...newNotif, status: 'draft', targetCount: 0 }
    setNotifications(prev => [notif, ...prev])
    setShowCreate(false)
    setNewNotif({ title: '', message: '', type: 'system', target: 'all' })
    toast.success('Notification created')
  }

  const sendNotif = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: 'sent' as const, sentAt: new Date().toISOString(), deliveredCount: n.targetCount } : n))
    toast.success('Notification sent!')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-bold text-white">Notifications</h1><p className="text-sm text-slate-400 mt-1">Push notification management</p></div>
        <button onClick={() => setShowCreate(true)} className="btn btn-primary"><Plus size={16} /> Create Notification</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {notifications.map(notif => (
          <div key={notif.id} className="glass-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-semibold uppercase border border-blue-500/20">{notif.type.replace('_', ' ')}</span>
              <StatusBadge status={notif.status} size="sm" />
            </div>
            <h3 className="text-sm font-semibold text-white">{notif.title}</h3>
            <p className="text-xs text-slate-400 line-clamp-2">{notif.message}</p>
            <div className="flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-white/5">
              <span>Target: {notif.target}</span>
              {notif.deliveredCount !== undefined && <span>{notif.deliveredCount?.toLocaleString()} / {notif.targetCount?.toLocaleString()}</span>}
            </div>
            <div className="flex gap-2">
              {notif.status === 'draft' && <button onClick={() => sendNotif(notif.id)} className="btn btn-primary btn-sm flex-1"><Send size={12} /> Send Now</button>}
              {notif.status === 'draft' && <button onClick={() => { setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, status: 'scheduled' as const } : n)); toast.success('Scheduled') }} className="btn btn-ghost btn-sm flex-1"><Clock size={12} /> Schedule</button>}
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Notification" size="md">
        <div className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Title</label><input value={newNotif.title} onChange={e => setNewNotif(p => ({ ...p, title: e.target.value }))} className="input-field" placeholder="Notification title" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Message</label><textarea value={newNotif.message} onChange={e => setNewNotif(p => ({ ...p, message: e.target.value }))} className="input-field min-h-[100px] resize-none" placeholder="Notification message" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Type</label>
              <select value={newNotif.type} onChange={e => setNewNotif(p => ({ ...p, type: e.target.value as Notification['type'] }))} className="input-field">
                <option value="property_alert">Property Alert</option><option value="maintenance">Maintenance</option><option value="marketing">Marketing</option><option value="system">System</option>
              </select>
            </div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Target</label>
              <select value={newNotif.target} onChange={e => setNewNotif(p => ({ ...p, target: e.target.value as Notification['target'] }))} className="input-field">
                <option value="all">All Users</option><option value="agents">Agents Only</option><option value="seekers">Seekers Only</option><option value="specific">Specific Users</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2 pt-4 border-t border-white/10">
            <button onClick={handleCreate} className="btn btn-primary flex-1">Create</button>
            <button onClick={() => setShowCreate(false)} className="btn btn-ghost">Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
