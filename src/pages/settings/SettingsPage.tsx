import { useState } from 'react'
import { Save, Globe, Bell, Shield, Mail, Key } from 'lucide-react'
import toast from 'react-hot-toast'

export default function SettingsPage() {
  const [general, setGeneral] = useState({ siteName: 'BrosCode', email: 'admin@broscode.com', phone: '+91 98765 43210' })
  const [security, setSecurity] = useState({ jwtExpiry: '7', sessionTimeout: '30', minPasswordLength: '8' })

  const handleSave = (section: string) => { toast.success(`${section} settings saved!`) }

  return (
    <div className="space-y-8 max-w-3xl">
      <div><h1 className="text-2xl font-bold text-white">Settings</h1><p className="text-sm text-slate-400 mt-1">Manage platform configuration</p></div>

      {/* General Settings */}
      <div className="glass-card p-6 space-y-5">
        <div className="flex items-center gap-3 mb-2"><Globe size={20} className="text-blue-400" /><h2 className="text-lg font-semibold text-white">General Settings</h2></div>
        <div className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Website Name</label><input value={general.siteName} onChange={e => setGeneral(p => ({ ...p, siteName: e.target.value }))} className="input-field" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Contact Email</label><input value={general.email} onChange={e => setGeneral(p => ({ ...p, email: e.target.value }))} className="input-field" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Contact Number</label><input value={general.phone} onChange={e => setGeneral(p => ({ ...p, phone: e.target.value }))} className="input-field" /></div>
        </div>
        <button onClick={() => handleSave('General')} className="btn btn-primary"><Save size={16} /> Save Changes</button>
      </div>

      {/* Notification Settings */}
      <div className="glass-card p-6 space-y-5">
        <div className="flex items-center gap-3 mb-2"><Bell size={20} className="text-amber-400" /><h2 className="text-lg font-semibold text-white">Notification Settings</h2></div>
        <div className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Firebase Server Key</label><input className="input-field" placeholder="Enter Firebase server key" type="password" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">SMTP Host</label><input className="input-field" placeholder="smtp.gmail.com" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">SMTP Port</label><input className="input-field" placeholder="587" /></div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">SMTP Username</label><input className="input-field" placeholder="email@domain.com" /></div>
          </div>
        </div>
        <button onClick={() => handleSave('Notification')} className="btn btn-primary"><Save size={16} /> Save Changes</button>
      </div>

      {/* Security Settings */}
      <div className="glass-card p-6 space-y-5">
        <div className="flex items-center gap-3 mb-2"><Shield size={20} className="text-emerald-400" /><h2 className="text-lg font-semibold text-white">Security Settings</h2></div>
        <div className="space-y-4">
          <div><label className="block text-sm font-medium text-slate-300 mb-2">JWT Expiry (days)</label><input value={security.jwtExpiry} onChange={e => setSecurity(p => ({ ...p, jwtExpiry: e.target.value }))} className="input-field" type="number" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Session Timeout (minutes)</label><input value={security.sessionTimeout} onChange={e => setSecurity(p => ({ ...p, sessionTimeout: e.target.value }))} className="input-field" type="number" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Minimum Password Length</label><input value={security.minPasswordLength} onChange={e => setSecurity(p => ({ ...p, minPasswordLength: e.target.value }))} className="input-field" type="number" /></div>
        </div>
        <button onClick={() => handleSave('Security')} className="btn btn-primary"><Save size={16} /> Save Changes</button>
      </div>
    </div>
  )
}
