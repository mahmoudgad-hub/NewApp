export default function Settings() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm mt-1" style={{ color: '#6b7280' }}>Manage your account preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
            <h3 className="text-white font-semibold mb-4">Profile Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: 'First Name', placeholder: 'Ahmed' },
                { label: 'Last Name', placeholder: 'Hassan' },
                { label: 'Email', placeholder: 'ahmed@example.com' },
                { label: 'Phone', placeholder: '+20 100 000 0000' },
              ].map(({ label, placeholder }) => (
                <div key={label}>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#9ca3af' }}>{label}</label>
                  <input
                    type="text"
                    defaultValue={placeholder}
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-colors"
                    style={{ backgroundColor: '#1e2535', border: '1px solid #252d3d', color: '#e2e8f0' }}
                  />
                </div>
              ))}
            </div>
            <button className="mt-5 px-5 py-2 rounded-lg text-sm font-medium text-white" style={{ background: 'linear-gradient(135deg, #4f6ef7, #7c3aed)' }}>
              Save Changes
            </button>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
            <h3 className="text-white font-semibold mb-4">Change Password</h3>
            <div className="space-y-4">
              {['Current Password', 'New Password', 'Confirm Password'].map((label) => (
                <div key={label}>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: '#9ca3af' }}>{label}</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                    style={{ backgroundColor: '#1e2535', border: '1px solid #252d3d', color: '#e2e8f0' }}
                  />
                </div>
              ))}
            </div>
            <button className="mt-5 px-5 py-2 rounded-lg text-sm font-medium text-white" style={{ background: 'linear-gradient(135deg, #4f6ef7, #7c3aed)' }}>
              Update Password
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
            <h3 className="text-white font-semibold mb-4">Notifications</h3>
            <div className="space-y-3">
              {['Email Notifications', 'Order Updates', 'User Signups', 'Weekly Reports'].map((item) => (
                <div key={item} className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#9ca3af' }}>{item}</span>
                  <button
                    className="w-10 h-5 rounded-full relative transition-colors"
                    style={{ backgroundColor: '#4f6ef7' }}
                  >
                    <span className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white block" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-5" style={{ backgroundColor: '#161b27', border: '1px solid #252d3d' }}>
            <h3 className="text-white font-semibold mb-1">Danger Zone</h3>
            <p className="text-xs mb-4" style={{ color: '#6b7280' }}>Irreversible actions</p>
            <button className="w-full px-4 py-2 rounded-lg text-sm font-medium transition-colors" style={{ backgroundColor: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
