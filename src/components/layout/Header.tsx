import { useSelector } from 'react-redux'
import { RootState } from '../../store'
import { Bell } from 'lucide-react'
import { getInitials } from '../../lib/utils'

export default function Header() {
  const { user } = useSelector((s: RootState) => s.auth)

  return (
    <header className="h-16 bg-dark-900/60 backdrop-blur-xl border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-20">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full hidden md:block">
          <input
            type="text"
            placeholder="Search listings, agents, users..."
            className="input-field px-4 py-2.5 text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">3</span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold">
            {user ? getInitials(user.name) : 'AD'}
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-white">{user?.name || 'Admin'}</p>
            <p className="text-[11px] text-slate-500 capitalize">{user?.role?.replace('_', ' ') || 'Super Admin'}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
