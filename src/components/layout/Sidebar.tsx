import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store'
import { toggleCollapse, toggleMobile, closeMobile } from '../../store/slices/sidebarSlice'
import { logout } from '../../store/slices/authSlice'
import {
  LayoutDashboard, Building2, Users, UserCheck, Calendar, MessageSquare,
  ShieldAlert, Bell, BarChart3, DollarSign, FileText, Settings, User,
  LogOut, ChevronLeft, ChevronRight, Menu, X, ChevronDown, ChevronUp
} from 'lucide-react'

interface NavItem {
  label: string
  icon: React.ReactNode
  path: string
  children?: { label: string; path: string }[]
}

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
  {
    label: 'Listings', icon: <Building2 size={20} />, path: '/listings', children: [
      { label: 'All Listings', path: '/listings' },
      { label: 'Pending', path: '/listings?status=pending' },
      { label: 'Approved', path: '/listings?status=approved' },
      { label: 'Rejected', path: '/listings?status=rejected' },
    ]
  },
  {
    label: 'Agents', icon: <UserCheck size={20} />, path: '/agents', children: [
      { label: 'Agent List', path: '/agents' },
      { label: 'Verification', path: '/agents?status=pending' },
    ]
  },
  { label: 'Users', icon: <Users size={20} />, path: '/users' },
  { label: 'Viewing Requests', icon: <Calendar size={20} />, path: '/viewing-requests' },
  { label: 'Chat Monitoring', icon: <MessageSquare size={20} />, path: '/chats' },
  { label: 'Fraud Management', icon: <ShieldAlert size={20} />, path: '/fraud' },
  { label: 'Notifications', icon: <Bell size={20} />, path: '/notifications' },
  { label: 'Analytics', icon: <BarChart3 size={20} />, path: '/analytics' },
  { label: 'Revenue', icon: <DollarSign size={20} />, path: '/revenue' },
  { label: 'Reports', icon: <FileText size={20} />, path: '/reports' },
  { label: 'Settings', icon: <Settings size={20} />, path: '/settings' },
]

export default function Sidebar() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { collapsed, mobileOpen } = useSelector((s: RootState) => s.sidebar)
  const { user } = useSelector((s: RootState) => s.auth)
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleExpand = (label: string) => {
    setExpandedItems(prev =>
      prev.includes(label) ? prev.filter(i => i !== label) : [...prev, label]
    )
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-white/5">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg shrink-0">
          B
        </div>
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="text-lg font-bold text-white">Nestfind</h1>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">Admin Portal</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <div key={item.label}>
            {item.children ? (
              <>
                <button
                  onClick={() => toggleExpand(item.label)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-slate-400 hover:text-white hover:bg-white/5 ${collapsed ? 'justify-center' : ''}`}
                  title={collapsed ? item.label : undefined}
                >
                  <span className="shrink-0">{item.icon}</span>
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      {expandedItems.includes(item.label) ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </>
                  )}
                </button>
                {!collapsed && expandedItems.includes(item.label) && (
                  <div className="ml-8 mt-1 space-y-1 animate-fade-in">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.path}
                        to={child.path}
                        onClick={() => dispatch(closeMobile())}
                        className={({ isActive }) =>
                          `block px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${isActive ? 'text-blue-400 bg-blue-500/10' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                          }`
                        }
                      >
                        {child.label}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <NavLink
                to={item.path}
                onClick={() => dispatch(closeMobile())}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                    ? 'text-white bg-gradient-to-r from-blue-600/20 to-purple-600/10 border border-blue-500/20 shadow-lg shadow-blue-500/5'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                  } ${collapsed ? 'justify-center' : ''}`
                }
                title={collapsed ? item.label : undefined}
              >
                <span className="shrink-0">{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            )}
          </div>
        ))}
      </nav>

      {/* User Profile & Logout */}
      <div className="border-t border-white/5 p-3 space-y-1">
        <NavLink
          to="/profile"
          onClick={() => dispatch(closeMobile())}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'text-white bg-white/10' : 'text-slate-400 hover:text-white hover:bg-white/5'
            } ${collapsed ? 'justify-center' : ''}`
          }
        >
          <User size={20} />
          {!collapsed && <span>{user?.name || 'Profile'}</span>}
        </NavLink>
        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200 ${collapsed ? 'justify-center' : ''}`}
        >
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col fixed left-0 top-0 h-screen bg-dark-900/80 backdrop-blur-xl border-r border-white/5 sidebar-transition z-30 ${collapsed ? 'w-[72px]' : 'w-[260px]'
          }`}
      >
        {sidebarContent}
        <button
          onClick={() => dispatch(toggleCollapse())}
          className="absolute -right-3 top-20 w-6 h-6 bg-dark-800 border border-white/10 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors"
        >
          {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
        </button>
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => dispatch(closeMobile())} />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`lg:hidden fixed left-0 top-0 h-screen w-[260px] bg-dark-900 border-r border-white/5 z-50 transform transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <button
          onClick={() => dispatch(closeMobile())}
          className="absolute right-3 top-5 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white"
        >
          <X size={20} />
        </button>
        {sidebarContent}
      </aside>

      {/* Mobile Menu Button */}
      <button
        onClick={() => dispatch(toggleMobile())}
        className="lg:hidden fixed top-4 left-4 z-30 w-10 h-10 bg-dark-800 border border-white/10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white"
      >
        <Menu size={20} />
      </button>
    </>
  )
}
