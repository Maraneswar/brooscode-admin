import { useState, useEffect } from 'react'
import { Save, Globe, Bell, Shield, Mail, Key, Server, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'
import { apiService } from '../../lib/api'

export default function SettingsPage() {
  const [general, setGeneral] = useState({ siteName: 'BrosCode', email: 'admin@broscode.com', phone: '+91 98765 43210' })
  const [security, setSecurity] = useState({ jwtExpiry: '7', sessionTimeout: '30', minPasswordLength: '8' })
  const [dbStatus, setDbStatus] = useState<'checking' | 'healthy' | 'unhealthy'>('checking')
  const [dbInfo, setDbInfo] = useState<string>('')

  const checkHealth = async () => {
    setDbStatus('checking')
    try {
      const health = await apiService.checkDatabaseHealth()
      setDbStatus('healthy')
      if (health.timestamp) {
        setDbInfo(`Database is online. Last checked: ${new Date(health.timestamp).toLocaleTimeString()}`)
      } else {
        setDbInfo('Database is online and active.')
      }
    } catch (err: any) {
      console.error(err)
      setDbStatus('unhealthy')
      setDbInfo(`Database connection offline: ${err.message || 'Error connecting to database'}`)
    }
  }

  useEffect(() => {
    checkHealth()
  }, [])

  const handleSave = (section: string) => { toast.success(`${section} settings saved!`) }

  return (
    <div className="space-y-8 max-w-3xl">
      <div><h1 className="text-2xl font-bold text-white">Settings</h1><p className="text-sm text-slate-400 mt-1">Manage platform configuration</p></div>

      {/* System Health Card */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Server size={20} className="text-blue-400" />
            <div>
              <h2 className="text-lg font-semibold text-white">System Status</h2>
              <p className="text-xs text-slate-400">Real-time status of backend services</p>
            </div>
          </div>
          <button 
            onClick={checkHealth}
            disabled={dbStatus === 'checking'}
            className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all disabled:opacity-50"
            title="Refresh Status"
          >
            <RefreshCw size={14} className={dbStatus === 'checking' ? 'animate-spin' : ''} />
          </button>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 pt-2 border-t border-white/5 justify-between items-start sm:items-center">
          <div className="flex items-center gap-3">
            <div className="relative flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                dbStatus === 'healthy' ? 'bg-emerald-400' : dbStatus === 'unhealthy' ? 'bg-red-400' : 'bg-amber-400'
              }`} />
              <span className={`relative inline-flex rounded-full h-3 w-3 ${
                dbStatus === 'healthy' ? 'bg-emerald-500' : dbStatus === 'unhealthy' ? 'bg-red-500' : 'bg-amber-500'
              }`} />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Database Server</p>
              <p className="text-xs text-slate-400">{dbInfo || 'Checking connection status...'}</p>
            </div>
          </div>
          
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border capitalize ${
            dbStatus === 'healthy' 
              ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20' 
              : dbStatus === 'unhealthy' 
                ? 'bg-red-500/15 text-red-400 border-red-500/20' 
                : 'bg-amber-500/15 text-amber-400 border-amber-500/20'
          }`}>
            {dbStatus === 'healthy' ? 'connected' : dbStatus === 'unhealthy' ? 'disconnected' : 'checking'}
          </span>
        </div>
      </div>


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
