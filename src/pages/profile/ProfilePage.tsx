import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store'
import { updateUser } from '../../store/slices/authSlice'
import { Save, Lock, User } from 'lucide-react'
import { getInitials } from '../../lib/utils'
import toast from 'react-hot-toast'

export default function ProfilePage() {
  const { user } = useSelector((s: RootState) => s.auth)
  const dispatch = useDispatch()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSaveProfile = () => {
    dispatch(updateUser({ name, email }))
    toast.success('Profile updated!')
  }

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) { toast.error('Passwords do not match'); return }
    if (newPassword.length < 8) { toast.error('Password must be at least 8 characters'); return }
    toast.success('Password changed!')
    setCurrentPassword(''); setNewPassword(''); setConfirmPassword('')
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div><h1 className="text-2xl font-bold text-white">My Profile</h1><p className="text-sm text-slate-400 mt-1">Manage your account settings</p></div>

      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-500/20">
            {user ? getInitials(user.name) : 'AD'}
          </div>
          <div><h3 className="text-xl font-bold text-white">{user?.name}</h3><p className="text-sm text-slate-400">{user?.email}</p><p className="text-xs text-slate-500 capitalize mt-1">{user?.role?.replace('_', ' ')}</p></div>
        </div>

        <div className="space-y-4 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 mb-2"><User size={18} className="text-blue-400" /><h3 className="text-base font-semibold text-white">Personal Information</h3></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label><input value={name} onChange={e => setName(e.target.value)} className="input-field" /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label><input value={email} onChange={e => setEmail(e.target.value)} className="input-field" /></div>
          <button onClick={handleSaveProfile} className="btn btn-primary"><Save size={16} /> Save Profile</button>
        </div>
      </div>

      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-2"><Lock size={18} className="text-amber-400" /><h3 className="text-base font-semibold text-white">Change Password</h3></div>
        <div><label className="block text-sm font-medium text-slate-300 mb-2">Current Password</label><input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} className="input-field" placeholder="••••••••" /></div>
        <div><label className="block text-sm font-medium text-slate-300 mb-2">New Password</label><input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} className="input-field" placeholder="••••••••" /></div>
        <div><label className="block text-sm font-medium text-slate-300 mb-2">Confirm New Password</label><input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} className="input-field" placeholder="••••••••" /></div>
        <button onClick={handleChangePassword} className="btn btn-primary"><Lock size={16} /> Change Password</button>
      </div>
    </div>
  )
}
