import { useApi } from '../hooks/useApi'

const mockOrders = [
  { id: '#ORD-001', customer: 'Ahmed Hassan', product: 'Pro Plan', amount: 299.00, status: 'completed', date: '2026-04-25' },
  { id: '#ORD-002', customer: 'Sara Mohamed', product: 'Basic Plan', amount: 99.00, status: 'pending', date: '2026-04-25' },
  { id: '#ORD-003', customer: 'Omar Ali', product: 'Enterprise', amount: 999.00, status: 'completed', date: '2026-04-24' },
  { id: '#ORD-004', customer: 'Nour Khaled', product: 'Pro Plan', amount: 299.00, status: 'cancelled', date: '2026-04-24' },
  { id: '#ORD-005', customer: 'Youssef Ibrahim', product: 'Basic Plan', amount: 99.00, status: 'processing', date: '2026-04-23' },
  { id: '#ORD-006', customer: 'Laila Mahmoud', product: 'Enterprise', amount: 999.00, status: 'completed', date: '2026-04-23' },
]

const statusStyle = {
  completed: { backgroundColor: 'rgba(16,185,129,0.15)', color: '#10b981' },
  pending: { backgroundColor: 'rgba(245,158,11,0.15)', color: '#f59e0b' },
  cancelled: { backgroundColor: 'rgba(239,68,68,0.15)', color: '#ef4444' },
  processing: { backgroundColor: 'rgba(79,110,247,0.15)', color: '#4f6ef7' },
}

export default function Orders() {
  const { data } = useApi('/orders')
  const orders = data || mockOrders

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Orders</h1>
          <p className="text-sm mt-1" style={{ color: '#6b7280' }}>Track and manage all orders</p>
        </div>
        <button
          className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #4f6ef7, #7c3aed)' }}
        >
          Export CSV
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: orders.length, color: '#4f6ef7' },
          { label: 'Completed', value: orders.filter(o => o.status === 'completed').length, color: '#10b981' },
          { label: 'Pending', value: orders.filter(o => o.status === 'pending').length, color: '#f59e0b' },
          { label: 'Cancelled', value: orders.filter(o => o.status === 'cancelled').length, color: '#ef4444' },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl p-4" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
            <p className="text-2xl font-bold" style={{ color }}>{value}</p>
            <p className="text-xs mt-1" style={{ color: '#6b7280' }}>{label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid #252d3d' }}>
                {['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Date'].map(h => (
                  <th key={h} className="text-left pb-3 pr-6 text-xs font-medium uppercase tracking-wider" style={{ color: '#4a5568' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="transition-colors hover:bg-white/5" style={{ borderBottom: '1px solid #1e2535' }}>
                  <td className="py-3.5 pr-6 font-medium" style={{ color: '#4f6ef7' }}>{order.id}</td>
                  <td className="py-3.5 pr-6 text-white">{order.customer}</td>
                  <td className="py-3.5 pr-6" style={{ color: '#9ca3af' }}>{order.product}</td>
                  <td className="py-3.5 pr-6 text-white font-medium">${order.amount.toFixed(2)}</td>
                  <td className="py-3.5 pr-6">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium capitalize" style={statusStyle[order.status]}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3.5" style={{ color: '#6b7280' }}>{order.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
