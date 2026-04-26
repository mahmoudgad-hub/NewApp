import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'

const barData = [
  { day: 'Mon', visits: 420 }, { day: 'Tue', visits: 380 }, { day: 'Wed', visits: 510 },
  { day: 'Thu', visits: 460 }, { day: 'Fri', visits: 640 }, { day: 'Sat', visits: 720 },
  { day: 'Sun', visits: 350 },
]

const pieData = [
  { name: 'Pro Plan', value: 45 },
  { name: 'Basic Plan', value: 30 },
  { name: 'Enterprise', value: 25 },
]

const PIE_COLORS = ['#4f6ef7', '#10b981', '#f59e0b']

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg p-3 shadow-xl text-sm" style={{ backgroundColor: '#1e2535', border: '1px solid #252d3d' }}>
      <p className="text-white">{label}: <span style={{ color: '#4f6ef7' }}>{payload[0].value}</span></p>
    </div>
  )
}

export default function Analytics() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-sm mt-1" style={{ color: '#6b7280' }}>Detailed performance insights</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
          <h3 className="text-white font-semibold mb-1">Daily Visits</h3>
          <p className="text-xs mb-5" style={{ color: '#6b7280' }}>Website traffic this week</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#252d3d" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6b7280', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="visits" fill="#4f6ef7" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
          <h3 className="text-white font-semibold mb-1">Revenue by Plan</h3>
          <p className="text-xs mb-5" style={{ color: '#6b7280' }}>Distribution across subscription tiers</p>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                {pieData.map((_, i) => (
                  <Cell key={i} fill={PIE_COLORS[i]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => `${v}%`} contentStyle={{ backgroundColor: '#1e2535', border: '1px solid #252d3d', borderRadius: 8 }} itemStyle={{ color: '#e2e8f0' }} />
              <Legend formatter={(val) => <span style={{ color: '#9ca3af', fontSize: 12 }}>{val}</span>} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Avg. Session Duration', value: '4m 32s', sub: '+12% vs last week' },
          { label: 'Bounce Rate', value: '38.4%', sub: '-3% vs last week' },
          { label: 'Pages per Session', value: '3.8', sub: '+0.4 vs last week' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-sm mt-1 font-medium" style={{ color: '#9ca3af' }}>{label}</p>
            <p className="text-xs mt-1" style={{ color: '#4a5568' }}>{sub}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
