import { Building2, Users, UserCheck, Calendar, Clock, TrendingUp, AlertTriangle, Eye } from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import KPICard from '../../components/ui/KPICard'
import { dashboardStats, recentActivities, listingGrowthData, userGrowthData, propertyTypeData, weeklySearchData, topLocalitiesData, revenueData } from '../../data/mockData'
import { formatDateTime } from '../../lib/utils'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-dark-800 border border-white/10 rounded-xl p-3 shadow-xl">
      <p className="text-xs font-semibold text-slate-300 mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} className="text-xs" style={{ color: entry.color }}>
          {entry.name}: <span className="font-bold">{entry.value.toLocaleString()}</span>
        </p>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Listings" value={dashboardStats.totalListings} change={12.5} icon={<Building2 size={22} />} color="blue" delay={0} />
        <KPICard title="Active Listings" value={dashboardStats.activeListings} change={8.3} icon={<Eye size={22} />} color="emerald" delay={50} />
        <KPICard title="Pending Review" value={dashboardStats.pendingListings} change={-3.2} icon={<Clock size={22} />} color="amber" delay={100} />
        <KPICard title="Rejected" value={dashboardStats.rejectedListings} change={-15.4} icon={<AlertTriangle size={22} />} color="rose" delay={150} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard title="Total Agents" value={dashboardStats.totalAgents} change={5.7} icon={<UserCheck size={22} />} color="purple" delay={200} />
        <KPICard title="Total Seekers" value={dashboardStats.totalSeekers} change={18.2} icon={<Users size={22} />} color="cyan" delay={250} />
        <KPICard title="Viewing Requests" value={dashboardStats.totalViewingRequests} change={22.1} icon={<Calendar size={22} />} color="pink" delay={300} />
        <KPICard title="New This Week" value={dashboardStats.newListingsThisWeek} change={9.8} icon={<TrendingUp size={22} />} color="indigo" delay={350} />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Listing Growth */}
        <div className="chart-container animate-fade-in" style={{ animationDelay: '200ms' }}>
          <h3 className="text-lg font-semibold text-white mb-4">Listing Growth</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={listingGrowthData}>
              <defs>
                <linearGradient id="listingGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="activeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="listings" name="Total" stroke="#3b82f6" fill="url(#listingGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="active" name="Active" stroke="#22c55e" fill="url(#activeGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* User Growth */}
        <div className="chart-container animate-fade-in" style={{ animationDelay: '300ms' }}>
          <h3 className="text-lg font-semibold text-white mb-4">User Growth</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={userGrowthData}>
              <defs>
                <linearGradient id="agentGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="seekerGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="seekers" name="Seekers" stroke="#06b6d4" fill="url(#seekerGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="agents" name="Agents" stroke="#8b5cf6" fill="url(#agentGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Searches */}
        <div className="chart-container animate-fade-in" style={{ animationDelay: '400ms' }}>
          <h3 className="text-lg font-semibold text-white mb-4">Weekly Searches</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={weeklySearchData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="day" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="searches" name="Searches" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Property Type Distribution */}
        <div className="chart-container animate-fade-in" style={{ animationDelay: '500ms' }}>
          <h3 className="text-lg font-semibold text-white mb-4">Property Types</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={propertyTypeData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} dataKey="value" nameKey="name" stroke="none">
                {propertyTypeData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend iconType="circle" formatter={(value: string) => <span className="text-xs text-slate-300">{value}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Overview */}
        <div className="chart-container animate-fade-in" style={{ animationDelay: '600ms' }}>
          <h3 className="text-lg font-semibold text-white mb-4">Revenue Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
              <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
              <YAxis stroke="#64748b" fontSize={12} tickFormatter={(v: number) => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="revenue" name="Revenue" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row: Top Localities + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Localities */}
        <div className="chart-container animate-fade-in" style={{ animationDelay: '700ms' }}>
          <h3 className="text-lg font-semibold text-white mb-4">Top Localities</h3>
          <div className="space-y-3">
            {topLocalitiesData.slice(0, 7).map((loc, i) => (
              <div key={loc.name} className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-500 w-5">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-200">{loc.name}</span>
                    <span className="text-xs text-slate-400">{loc.listings} listings</span>
                  </div>
                  <div className="w-full h-1.5 bg-dark-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                      style={{ width: `${(loc.listings / 350) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="chart-container animate-fade-in" style={{ animationDelay: '800ms' }}>
          <h3 className="text-lg font-semibold text-white mb-4">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg shrink-0">
                  {activity.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">{activity.title}</p>
                  <p className="text-xs text-slate-400 truncate">{activity.description}</p>
                  <p className="text-[11px] text-slate-600 mt-1">{formatDateTime(activity.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
