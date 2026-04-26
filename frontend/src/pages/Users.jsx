import { useApi } from '../hooks/useApi'

const mockUsers = [
  { id: 1, name: 'Ahmed Hassan', email: 'ahmed@example.com', role: 'Admin', status: 'active', avatar: 'AH' },
  { id: 2, name: 'Sara Mohamed', email: 'sara@example.com', role: 'Editor', status: 'active', avatar: 'SM' },
  { id: 3, name: 'Omar Ali', email: 'omar@example.com', role: 'Viewer', status: 'inactive', avatar: 'OA' },
  { id: 4, name: 'Nour Khaled', email: 'nour@example.com', role: 'Editor', status: 'active', avatar: 'NK' },
  { id: 5, name: 'Youssef Ibrahim', email: 'youssef@example.com', role: 'Viewer', status: 'active', avatar: 'YI' },
]

const avatarColors = ['#4f6ef7', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']
const roleStyle = {
  Admin: { backgroundColor: 'rgba(79,110,247,0.15)', color: '#4f6ef7' },
  Editor: { backgroundColor: 'rgba(16,185,129,0.15)', color: '#10b981' },
  Viewer: { backgroundColor: 'rgba(107,114,128,0.15)', color: '#9ca3af' },
}

export default function Users() {
  const { data } = useApi('/users')
  const users = data || mockUsers

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Users</h1>
          <p className="text-sm mt-1" style={{ color: '#6b7280' }}>Manage your team members</p>
        </div>
        <button
          className="px-4 py-2 rounded-lg text-sm font-medium text-white transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #4f6ef7, #7c3aed)' }}
        >
          + Add User
        </button>
      </div>

      <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid #252d3d' }}>
                {['User', 'Email', 'Role', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left pb-3 pr-6 text-xs font-medium uppercase tracking-wider" style={{ color: '#4a5568' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={user.id} className="transition-colors hover:bg-white/5" style={{ borderBottom: '1px solid #1e2535' }}>
                  <td className="py-4 pr-6">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0"
                        style={{ backgroundColor: avatarColors[i % avatarColors.length] }}
                      >
                        {user.avatar}
                      </div>
                      <span className="text-white font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-4 pr-6" style={{ color: '#9ca3af' }}>{user.email}</td>
                  <td className="py-4 pr-6">
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium" style={roleStyle[user.role]}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-4 pr-6">
                    <span className="flex items-center gap-1.5 text-xs font-medium" style={{ color: user.status === 'active' ? '#10b981' : '#6b7280' }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: user.status === 'active' ? '#10b981' : '#6b7280' }} />
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 rounded text-xs font-medium transition-colors" style={{ backgroundColor: '#1e2535', color: '#9ca3af' }}>Edit</button>
                      <button className="px-3 py-1 rounded text-xs font-medium transition-colors" style={{ backgroundColor: 'rgba(239,68,68,0.1)', color: '#ef4444' }}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
