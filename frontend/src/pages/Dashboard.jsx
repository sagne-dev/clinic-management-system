import { Users, CalendarClock } from 'lucide-react'
import { mockPatients, mockAppointments } from '../data/mockData'
import Card from '../components/ui/Card'
import './Dashboard.css'

function Dashboard() {
  // TODO: replace mockPatients/mockAppointments with a fetch() to the Express API later
  const recentPatients = mockPatients.slice(0, 3)

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Overview of clinic activity</p>
      </div>

      <div className="dashboard-stats">
        <Card icon={Users} accent="primary">
          <h3>Total Patients</h3>
          <p>{mockPatients.length}</p>
        </Card>
        <Card icon={CalendarClock} accent="success">
          <h3>Total Appointments</h3>
          <p>{mockAppointments.length}</p>
        </Card>
      </div>

      <div className="dashboard-recent">
        <h2>Recent Patients</h2>
        {recentPatients.length === 0 ? (
          <p className="empty-state">No recent patients.</p>
        ) : (
          <ul className="recent-list">
            {recentPatients.map((p) => (
              <li key={p.id} className="recent-item">
                <div className="recent-avatar">{p.fullName.charAt(0)}</div>
                <div className="recent-info">
                  <span className="recent-name">{p.fullName}</span>
                  <span className="recent-meta">{p.age} yrs • {p.bloodType}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Dashboard