import { mockPatients, mockAppointments } from '../data/mockData'
import Card from '../components/ui/Card'

function Dashboard() {
  // TODO: replace mockPatients/mockAppointments with a fetch() to the Express API later
  const recentPatients = mockPatients.slice(0, 3)

  return (
    <div>
      <h1>Dashboard</h1>

      <div style={{ display: 'flex', gap: '16px', margin: '16px 0' }}>
        <Card>
          <h3>Total Patients</h3>
          <p>{mockPatients.length}</p>
        </Card>
        <Card>
          <h3>Total Appointments</h3>
          <p>{mockAppointments.length}</p>
        </Card>
      </div>

      <h2>Recent Patients</h2>
      <ul>
        {recentPatients.map((p) => (
          <li key={p.id}>{p.fullName} — {p.age} yrs — {p.bloodType}</li>
        ))}
      </ul>
    </div>
  )
}

export default Dashboard