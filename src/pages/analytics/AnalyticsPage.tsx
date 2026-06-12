import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import KPICard from '../../components/ui/KPICard'
import { dashboardStats, listingGrowthData, userGrowthData, propertyTypeData, weeklySearchData, topLocalitiesData } from '../../data/mockData'
import { Building2, Users, UserCheck, Eye, Search as SearchIcon, Calendar, MapPin, TrendingUp } from 'lucide-react'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-800 border border-white/10 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-1">{label}</p>
      {payload.map((e: any, i: number) => (
        <p key={i} className="text-xs" style={{ color: e.color }}>{e.name}: <span className="font-bold">{e.value.toLocaleString()}</span></p>
      ))}
    </div>
  )
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div><h1 className="text-2xl font-bold text-white">Analytics</h1><p className="text-sm text-slate-400 mt-1">Platform-wide analytics and insights</p></div>

      {/* Listing Analytics */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Building2 size={20} className="text-blue-400" /> Listing Analytics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="Total" value={dashboardStats.totalListings} icon={<Building2 size={20} />} color="blue" />
          <KPICard title="Active" value={dashboardStats.activeListings} icon={<Eye size={20} />} color="emerald" />
          <KPICard title="Pending" value={dashboardStats.pendingListings} icon={<TrendingUp size={20} />} color="amber" />
          <KPICard title="Rejected" value={dashboardStats.rejectedListings} icon={<Building2 size={20} />} color="rose" />
        </div>
      </div>

      {/* User Analytics */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Users size={20} className="text-purple-400" /> User Analytics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="Agents" value={dashboardStats.totalAgents} icon={<UserCheck size={20} />} color="purple" />
          <KPICard title="Seekers" value={dashboardStats.totalSeekers} icon={<Users size={20} />} color="cyan" />
          <KPICard title="Active Users" value="9,842" icon={<Users size={20} />} color="emerald" />
          <KPICard title="New This Month" value="1,247" icon={<TrendingUp size={20} />} color="indigo" />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-white mb-4">Listing Growth Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={listingGrowthData}>
              <defs><linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} /><stop offset="100%" stopColor="#3b82f6" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} /><YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} /><Legend />
              <Area type="monotone" dataKey="listings" name="Total" stroke="#3b82f6" fill="url(#ag1)" strokeWidth={2} />
              <Area type="monotone" dataKey="active" name="Active" stroke="#22c55e" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-white mb-4">User Growth Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} /><YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} /><Legend />
              <Area type="monotone" dataKey="seekers" name="Seekers" stroke="#06b6d4" fill="transparent" strokeWidth={2} />
              <Area type="monotone" dataKey="agents" name="Agents" stroke="#8b5cf6" fill="transparent" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Search & Locality Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><SearchIcon size={18} className="text-blue-400" /> Search Analytics</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={weeklySearchData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={12} /><YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="searches" name="Searches" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-xs"><span className="text-slate-400">Most Searched Area</span><span className="text-white font-semibold">Bandra West</span></div>
            <div className="flex justify-between text-xs"><span className="text-slate-400">Most Searched Type</span><span className="text-white font-semibold">Apartment</span></div>
            <div className="flex justify-between text-xs"><span className="text-slate-400">Most Searched BHK</span><span className="text-white font-semibold">2 BHK</span></div>
          </div>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-white mb-4">Property Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={propertyTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={85} dataKey="value" nameKey="name" stroke="none">
                {propertyTypeData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" formatter={(v: string) => <span className="text-xs text-slate-300">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><MapPin size={18} className="text-emerald-400" /> Top Localities</h3>
          <div className="space-y-3">
            {topLocalitiesData.map((loc, i) => (
              <div key={loc.name} className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-600 w-4">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1"><span className="text-xs font-medium text-slate-200">{loc.name}</span><span className="text-[10px] text-slate-500">{loc.searches.toLocaleString()} searches</span></div>
                  <div className="w-full h-1 bg-dark-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-blue-500" style={{ width: `${(loc.searches / 9000) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Viewing Analytics */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2"><Calendar size={20} className="text-pink-400" /> Viewing Analytics</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="Total Requests" value={dashboardStats.totalViewingRequests} icon={<Calendar size={20} />} color="pink" />
          <KPICard title="Approved" value="2,187" icon={<Calendar size={20} />} color="emerald" />
          <KPICard title="Completed Visits" value="1,845" icon={<Eye size={20} />} color="blue" />
          <KPICard title="Pending" value="412" icon={<TrendingUp size={20} />} color="amber" />
        </div>
      </div>
    </div>
  )
}
