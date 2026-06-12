import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import KPICard from '../../components/ui/KPICard'
import StatusBadge from '../../components/ui/StatusBadge'
import { mockRevenue, revenueData } from '../../data/mockData'
import { DollarSign, TrendingUp, Users, Calendar } from 'lucide-react'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-800 border border-white/10 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-1">{label}</p>
      {payload.map((e: any, i: number) => (
        <p key={i} className="text-xs" style={{ color: e.color }}>{e.name}: <span className="font-bold">₹{e.value.toLocaleString()}</span></p>
      ))}
    </div>
  )
}

export default function RevenuePage() {
  const [subscriptions] = useState(mockRevenue)

  const planColors: Record<string, string> = { basic: 'text-slate-400', premium: 'text-amber-400', enterprise: 'text-purple-400' }

  return (
    <div className="space-y-8">
      <div><h1 className="text-2xl font-bold text-white">Revenue Management</h1><p className="text-sm text-slate-400 mt-1">Subscription plans and revenue tracking</p></div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Active Plans" value={subscriptions.filter(s => s.status === 'active').length} icon={<Users size={20} />} color="emerald" />
        <KPICard title="Expiring Soon" value={1} icon={<Calendar size={20} />} color="amber" />
        <KPICard title="Monthly Revenue" value="₹54.9K" icon={<DollarSign size={20} />} color="blue" change={12.3} />
        <KPICard title="Annual Revenue" value="₹5.34L" icon={<TrendingUp size={20} />} color="purple" change={28.7} />
      </div>

      <div className="chart-container">
        <h3 className="text-lg font-semibold text-white mb-4">Revenue Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="revenue" name="Revenue" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="p-4 border-b border-white/5"><h3 className="text-lg font-semibold text-white">Subscriptions</h3></div>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Agent</th><th>Plan</th><th>Amount</th><th>Start</th><th>End</th><th>Status</th></tr></thead>
            <tbody>
              {subscriptions.map(sub => (
                <tr key={sub.id}>
                  <td className="text-sm text-white font-medium">{sub.agentName}</td>
                  <td><span className={`text-sm font-semibold capitalize ${planColors[sub.plan]}`}>{sub.plan}</span></td>
                  <td className="text-sm text-white font-semibold">₹{sub.amount.toLocaleString()}</td>
                  <td className="text-xs text-slate-400">{sub.startDate}</td>
                  <td className="text-xs text-slate-400">{sub.endDate}</td>
                  <td><StatusBadge status={sub.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
