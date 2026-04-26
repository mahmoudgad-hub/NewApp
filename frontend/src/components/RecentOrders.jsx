import { useApi } from '../hooks/useApi'

const mockOrders = [
  { id: '#ORD-001', customer: 'Ahmed Hassan', product: 'Pro Plan', amount: 299.00, status: 'completed', date: '2026-04-25' },
  { id: '#ORD-002', customer: 'Sara Mohamed', product: 'Basic Plan', amount: 99.00, status: 'pending', date: '2026-04-25' },
  { id: '#ORD-003', customer: 'Omar Ali', product: 'Enterprise', amount: 999.00, status: 'completed', date: '2026-04-24' },
  { id: '#ORD-004', customer: 'Nour Khaled', product: 'Pro Plan', amount: 299.00, status: 'cancelled', date: '2026-04-24' },
  { id: '#ORD-005', customer: 'Youssef Ibrahim', product: 'Basic Plan', amount: 99.00, status: 'processing', date: '2026-04-23' },
]

const statusStyle = {
  completed: { backgroundColor: 'rgba(16,185,129,0.15)', color: '#10b981' },
  pending: { backgroundColor: 'rgba(245,158,11,0.15)', color: '#f59e0b' },
  cancelled: { backgroundColor: 'rgba(239,68,68,0.15)', color: '#ef4444' },
  processing: { backgroundColor: 'rgba(79,110,247,0.15)', color: '#4f6ef7' },
}

export default function RecentOrders() {
  const { data } = useApi('/orders')
  const orders = data || mockOrders

  return (
    <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-white font-semibold">Recent Orders</h3>
          <p className="text-xs mt-1" style={{ color: '#6b7280' }}>Latest transactions</p>
        </div>
        <button className="text-xs font-medium px-3 py-1.5 rounded-lg transition-colors" style={{ backgroundColor: '#1e2535', color: '#4f6ef7' }}>
          View all
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr style={{ borderBottom: '1px solid #252d3d' }}>
              {['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Date'].map(h => (
                <th key={h} className="text-left pb-3 pr-4 text-xs font-medium uppercase tracking-wider" style={{ color: '#4a5568' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="transition-colors hover:bg-white/5" style={{ borderBottom: '1px solid #1e2535' }}>
                <td className="py-3 pr-4 font-medium" style={{ color: '#4f6ef7' }}>{order.id}</td>
                <td className="py-3 pr-4 text-white">{order.customer}</td>
                <td className="py-3 pr-4" style={{ color: '#9ca3af' }}>{order.product}</td>
                <td className="py-3 pr-4 text-white font-medium">${order.amount.toFixed(2)}</td>
                <td className="py-3 pr-4">
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium capitalize" style={statusStyle[order.status]}>
                    {order.status}
                  </span>
                </td>
                <td className="py-3" style={{ color: '#6b7280' }}>{order.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
