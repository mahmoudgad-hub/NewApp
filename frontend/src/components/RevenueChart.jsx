import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useApi } from '../hooks/useApi'

const mockData = [
  { month: 'Jan', revenue: 32000, expense: 18000 },
  { month: 'Feb', revenue: 28000, expense: 15000 },
  { month: 'Mar', revenue: 41000, expense: 22000 },
  { month: 'Apr', revenue: 37000, expense: 20000 },
  { month: 'May', revenue: 45000, expense: 25000 },
  { month: 'Jun', revenue: 52000, expense: 28000 },
  { month: 'Jul', revenue: 48000, expense: 24000 },
  { month: 'Aug', revenue: 61000, expense: 30000 },
  { month: 'Sep', revenue: 55000, expense: 27000 },
  { month: 'Oct', revenue: 67000, expense: 32000 },
  { month: 'Nov', revenue: 72000, expense: 35000 },
  { month: 'Dec', revenue: 80000, expense: 38000 },
]

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg p-3 shadow-xl text-sm" style={{ backgroundColor: '#1e2535', border: '1px solid #252d3d' }}>
      <p className="font-semibold text-white mb-2">{label}</p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: ${p.value.toLocaleString()}
        </p>
      ))}
    </div>
  )
}

export default function RevenueChart() {
  const { data } = useApi('/revenue')
  const chartData = data || mockData

  return (
    <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-white font-semibold">Revenue Overview</h3>
          <p className="text-xs mt-1" style={{ color: '#6b7280' }}>Revenue vs Expenses this year</p>
        </div>
        <div className="flex gap-2">
          {['1M', '3M', '1Y'].map((p, i) => (
            <button
              key={p}
              className="px-3 py-1 text-xs rounded-md font-medium transition-colors"
              style={{
                backgroundColor: i === 2 ? '#4f6ef7' : '#1e2535',
                color: i === 2 ? '#fff' : '#6b7280',
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f6ef7" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4f6ef7" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#252d3d" vertical={false} />
          <XAxis dataKey="month" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v/1000}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: 16 }}
            formatter={(val) => <span style={{ color: '#9ca3af', fontSize: 12 }}>{val}</span>}
          />
          <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#4f6ef7" strokeWidth={2} fill="url(#revGrad)" />
          <Area type="monotone" dataKey="expense" name="Expense" stroke="#10b981" strokeWidth={2} fill="url(#expGrad)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
