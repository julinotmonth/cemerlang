import React from 'react'
import { motion } from 'framer-motion'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'
import { TrendingUp, Users, DollarSign, Package } from 'lucide-react'
import StatCard from '@/components/ui/StatCard'
import { CHART_DATA, PLAN_DISTRIBUTION, DASHBOARD_STATS } from '@/lib/data'
import { formatCurrency } from '@/lib/utils'

const AdminReports: React.FC = () => {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-black text-primary tracking-tight">Laporan</h1>
        <p className="text-muted text-sm mt-1">Analitik dan laporan keanggotaan gym.</p>
      </motion.div>

      {/* Stats */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { title: 'Total Member', value: DASHBOARD_STATS.totalMembers.toLocaleString(), icon: <Users className="w-6 h-6" />, color: 'blue' as const, trend: { value: 12, label: 'vs bulan lalu' } },
          { title: 'Pendaftaran Bulan Ini', value: DASHBOARD_STATS.thisMonthRegistrations, icon: <TrendingUp className="w-6 h-6" />, color: 'red' as const, trend: { value: 18, label: 'vs bulan lalu' } },
          { title: 'Member Aktif', value: DASHBOARD_STATS.activeMembers.toLocaleString(), icon: <Package className="w-6 h-6" />, color: 'green' as const, trend: { value: 5, label: 'vs bulan lalu' } },
          { title: 'Pendapatan Bulan Ini', value: formatCurrency(DASHBOARD_STATS.monthlyRevenue), icon: <DollarSign className="w-6 h-6" />, color: 'purple' as const, trend: { value: 22, label: 'vs bulan lalu' } },
        ].map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <StatCard {...s} />
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="bg-white rounded-2xl p-6 shadow-card border border-gray-100">
          <h3 className="font-bold text-primary mb-1">Pendapatan per Bulan</h3>
          <p className="text-xs text-muted mb-5">6 bulan terakhir</p>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 1000000).toFixed(0)}jt`} />
              <Tooltip formatter={val => [formatCurrency(val as number), 'Pendapatan']} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
              <Bar dataKey="revenue" fill="#E94560" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Line chart */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="bg-white rounded-2xl p-6 shadow-card border border-gray-100">
          <h3 className="font-bold text-primary mb-1">Tren Pendaftaran</h3>
          <p className="text-xs text-muted mb-5">6 bulan terakhir</p>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={CHART_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={val => [`${val} orang`, 'Pendaftaran']} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)' }} />
              <Line type="monotone" dataKey="registrations" stroke="#0F3460" strokeWidth={3} dot={{ fill: '#0F3460', r: 5, strokeWidth: 0 }} activeDot={{ r: 7, fill: '#0F3460', strokeWidth: 0 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Distribution */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="bg-white rounded-2xl p-6 shadow-card border border-gray-100">
        <h3 className="font-bold text-primary mb-1">Distribusi Paket Keanggotaan</h3>
        <p className="text-xs text-muted mb-6">Persentase member per paket</p>
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <ResponsiveContainer width="100%" height={220} className="flex-1 max-w-xs mx-auto">
            <PieChart>
              <Pie data={PLAN_DISTRIBUTION} cx="50%" cy="50%" outerRadius={100} paddingAngle={4} dataKey="value">
                {PLAN_DISTRIBUTION.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={val => [`${val}%`, 'Porsi']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 space-y-4">
            {PLAN_DISTRIBUTION.map(item => (
              <div key={item.name}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                    <span className="text-sm font-semibold text-primary">{item.name}</span>
                  </div>
                  <span className="text-sm font-black text-primary">{item.value}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${item.value}%`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default AdminReports
