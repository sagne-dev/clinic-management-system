import { useState, useEffect } from 'react'
import { getAppointments, createAppointment, updateAppointment, deleteAppointment } from '../api/appointments'
import { getPatients } from '../api/patients'
import { getDoctors } from '../api/doctors'

function Appointments() {
  const [appointments, setAppointments] = useState([])
  const [patients, setPatients] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({ patient: '', doctor: '', date: '', time: '', reason: '', status: 'Scheduled' })
  const [editingId, setEditingId] = useState(null)

  const loadAppointments = () => {
    getAppointments().then(setAppointments).catch((err) => setError(err.message))
  }

  useEffect(() => {
    setLoading(true)
    Promise.all([getAppointments(), getPatients(), getDoctors()])
      .then(([appts, pats, docs]) => {
        setAppointments(appts)
        setPatients(pats)
        setDoctors(docs)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await updateAppointment(editingId, formData)
        setEditingId(null)
      } else {
        await createAppointment(formData)
      }
      setFormData({ patient: '', doctor: '', date: '', time: '', reason: '', status: 'Scheduled' })
      loadAppointments()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleEdit = (a) => {
    setFormData({
      patient: a.patient?._id || '',
      doctor: a.doctor?._id || '',
      date: a.date,
      time: a.time,
      reason: a.reason || '',
      status: a.status,
    })
    setEditingId(a._id)
  }

  const handleDelete = async (id) => {
    try {
      await deleteAppointment(id)
      loadAppointments()
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <p>Loading appointments...</p>

  return (
    <div>
      <h1>Appointments</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '16px 0' }}>
        <select name="patient" value={formData.patient} onChange={handleChange} required>
          <option value="">Select Patient</option>
          {patients.map((p) => <option key={p._id} value={p._id}>{p.fullName}</option>)}
        </select>
        <select name="doctor" value={formData.doctor} onChange={handleChange} required>
          <option value="">Select Doctor</option>
          {doctors.map((d) => <option key={d._id} value={d._id}>{d.fullName}</option>)}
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
              <tr key={a._id}>
                <td>{a.patient?.fullName || 'Unknown'}</td>
                <td>{a.doctor?.fullName || 'Unknown'}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>{a.status}</td>
                <td>
                  <button onClick={() => handleEdit(a)}>Edit</button>
                  <button onClick={() => handleDelete(a._id)}>Delete</button>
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