import { useApi } from '../hooks/useApi'

const mockActivities = [
  { id: 1, message: 'New order #ORD-001 received from Ahmed Hassan', time: '2 min ago', type: 'order' },
  { id: 2, message: 'User Sara Mohamed updated her profile', time: '15 min ago', type: 'user' },
  { id: 3, message: 'Payment of $999 received for Enterprise plan', time: '1 hr ago', type: 'payment' },
  { id: 4, message: 'New user registered: Youssef Ibrahim', time: '3 hrs ago', type: 'user' },
  { id: 5, message: 'Order #ORD-004 was cancelled by Nour Khaled', time: '5 hrs ago', type: 'order' },
]

const typeColor = {
  order: '#4f6ef7',
  user: '#10b981',
  payment: '#f59e0b',
}

const typeIcon = {
  order: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
  ),
  user: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  payment: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
}

export default function ActivityFeed() {
  const { data } = useApi('/activities')
  const activities = data || mockActivities

  return (
    <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
      <div className="mb-5">
        <h3 className="text-white font-semibold">Recent Activity</h3>
        <p className="text-xs mt-1" style={{ color: '#6b7280' }}>Latest system events</p>
      </div>
      <div className="space-y-4">
        {activities.map((activity, i) => (
          <div key={activity.id} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white"
                style={{ backgroundColor: typeColor[activity.type] + '33', color: typeColor[activity.type] }}
              >
                {typeIcon[activity.type]}
              </div>
              {i < activities.length - 1 && (
                <div className="w-px flex-1 mt-2" style={{ backgroundColor: '#252d3d' }} />
              )}
            </div>
            <div className="pb-4 flex-1">
              <p className="text-sm" style={{ color: '#d1d5db' }}>{activity.message}</p>
              <p className="text-xs mt-1" style={{ color: '#4a5568' }}>{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
