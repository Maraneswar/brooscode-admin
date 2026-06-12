import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  change?: number
  icon: React.ReactNode
  color: string
  delay?: number
}

export default function KPICard({ title, value, change, icon, color, delay = 0 }: KPICardProps) {
  const colorMap: Record<string, { border: string; shadow: string; icon: string }> = {
    blue: { border: 'border-blue-500/10 hover:border-blue-500/30', shadow: 'shadow-blue-500/5', icon: 'from-blue-500 to-blue-600' },
    purple: { border: 'border-purple-500/10 hover:border-purple-500/30', shadow: 'shadow-purple-500/5', icon: 'from-purple-500 to-purple-600' },
    emerald: { border: 'border-emerald-500/10 hover:border-emerald-500/30', shadow: 'shadow-emerald-500/5', icon: 'from-emerald-500 to-emerald-600' },
    amber: { border: 'border-amber-500/10 hover:border-amber-500/30', shadow: 'shadow-amber-500/5', icon: 'from-amber-500 to-amber-600' },
    rose: { border: 'border-rose-500/10 hover:border-rose-500/30', shadow: 'shadow-rose-500/5', icon: 'from-rose-500 to-rose-600' },
    cyan: { border: 'border-cyan-500/10 hover:border-cyan-500/30', shadow: 'shadow-cyan-500/5', icon: 'from-cyan-500 to-cyan-600' },
    pink: { border: 'border-pink-500/10 hover:border-pink-500/30', shadow: 'shadow-pink-500/5', icon: 'from-pink-500 to-pink-600' },
    indigo: { border: 'border-indigo-500/10 hover:border-indigo-500/30', shadow: 'shadow-indigo-500/5', icon: 'from-indigo-500 to-indigo-600' },
  }

  const c = colorMap[color] || colorMap.blue

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-hero-card border ${c.border} p-5 shadow-lg ${c.shadow} transition-all duration-300 hover:scale-[1.02] hover:shadow-xl animate-fade-in group`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-bold text-white">{typeof value === 'number' ? value.toLocaleString() : value}</p>
          {change !== undefined && (
            <div className={`flex items-center gap-1 text-xs font-semibold ${change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
              {change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span>{Math.abs(change)}% from last week</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${c.icon} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-white/[0.03] group-hover:scale-150 transition-transform duration-500" />
    </div>
  )
}
