
import { useState } from 'react'
import { mockAppointments, mockPatients, mockDoctors } from '../data/mockData'

function Appointments() {
  // TODO: replace with GET/POST/PUT/DELETE to /api/appointments
  const [appointments, setAppointments] = useState(mockAppointments)
  const [formData, setFormData] = useState({ patientName: '', doctorName: '', date: '', time: '', reason: '', status: 'Scheduled' })
  const [editingId, setEditingId] = useState(null)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      setAppointments(appointments.map((a) => (a.id === editingId ? { ...formData, id: editingId } : a)))
      setEditingId(null)
    } else {
      setAppointments([...appointments, { ...formData, id: Date.now() }])
    }
    setFormData({ patientName: '', doctorName: '', date: '', time: '', reason: '', status: 'Scheduled' })
  }

  const handleEdit = (a) => { setFormData(a); setEditingId(a.id) }
  const handleDelete = (id) => setAppointments(appointments.filter((a) => a.id !== id))

  return (
    <div>
      <h1>Appointments</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '16px 0' }}>
        <select name="patientName" value={formData.patientName} onChange={handleChange} required>
          <option value="">Select Patient</option>
          {mockPatients.map((p) => <option key={p.id} value={p.fullName}>{p.fullName}</option>)}
        </select>
        <select name="doctorName" value={formData.doctorName} onChange={handleChange} required>
          <option value="">Select Doctor</option>
          {mockDoctors.map((d) => <option key={d.id} value={d.fullName}>{d.fullName}</option>)}
        </select>
        <input name="date" type="date" value={formData.date} onChange={handleChange} required />
        <input name="time" type="time" value={formData.time} onChange={handleChange} required />
        <input name="reason" placeholder="Reason" value={formData.reason} onChange={handleChange} />
        <select name="status" value={formData.status} onChange={handleChange}>
          <option>Scheduled</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
        <button type="submit">{editingId ? 'Update' : 'Add'} Appointment</button>
      </form>

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>Patient</th><th>Doctor</th><th>Date</th><th>Time</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {appointments.length === 0 ? (
            <tr><td colSpan="6">No appointments found.</td></tr>
          ) : (
            appointments.map((a) => (
              <tr key={a.id}>
                <td>{a.patientName}</td>
                <td>{a.doctorName}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.status}</td>
                <td>
                  <button onClick={() => handleEdit(a)}>Edit</button>
                  <button onClick={() => handleDelete(a.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Appointments