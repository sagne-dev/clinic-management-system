
import { Bell, UserCircle } from 'lucide-react'
import './Topbar.css'

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-search">
        <input type="text" placeholder="Search..." />
      </div>

      <div className="topbar-actions">
        <button className="topbar-icon-btn" aria-label="Notifications">
          <Bell size={20} />
        </button>
        <div className="topbar-user">
          <UserCircle size={28} />
          <span>Admin</span>
        </div>
      </div>
    </header>
  )
}

export default Topbar