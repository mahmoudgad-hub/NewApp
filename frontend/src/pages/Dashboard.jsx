import { useApi } from '../hooks/useApi'
import StatCard from '../components/StatCard'
import RevenueChart from '../components/RevenueChart'
import RecentOrders from '../components/RecentOrders'
import ActivityFeed from '../components/ActivityFeed'

const mockStats = [
  { title: 'Total Revenue', value: '$48,295', change: 12.5, trend: 'up', icon: 'revenue' },
  { title: 'Total Orders', value: '1,842', change: 8.2, trend: 'up', icon: 'orders' },
  { title: 'Active Users', value: '3,671', change: 2.4, trend: 'down', icon: 'users' },
  { title: 'Conversion Rate', value: '4.7%', change: 1.1, trend: 'up', icon: 'conversion' },
]

export default function Dashboard() {
  const { data: stats } = useApi('/stats')
  const displayStats = stats || mockStats

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm mt-1" style={{ color: '#6b7280' }}>
          Welcome back, Ahmed — here's what's happening today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {displayStats.map((stat) => (
          <StatCard key={stat.title} stat={stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <ActivityFeed />
        </div>
      </div>

      <div>
        <RecentOrders />
      </div>
    </div>
  )
}
