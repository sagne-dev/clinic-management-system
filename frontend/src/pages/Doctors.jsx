
import { useState } from 'react'
import { mockDoctors } from '../data/mockData'

function Doctors() {
  // TODO: replace with GET/POST/PUT/DELETE to /api/doctors
  const [doctors, setDoctors] = useState(mockDoctors)
  const [formData, setFormData] = useState({ fullName: '', specialty: '', phone: '' })
  const [editingId, setEditingId] = useState(null)

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      setDoctors(doctors.map((d) => (d.id === editingId ? { ...formData, id: editingId } : d)))
      setEditingId(null)
    } else {
      setDoctors([...doctors, { ...formData, id: Date.now() }])
    }
    setFormData({ fullName: '', specialty: '', phone: '' })
  }

  const handleEdit = (doctor) => {
    setFormData({ fullName: doctor.fullName, specialty: doctor.specialty, phone: doctor.phone })
    setEditingId(doctor.id)
  }

  const handleDelete = (id) => setDoctors(doctors.filter((d) => d.id !== id))

  return (
    <div>
      <h1>Doctors</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', margin: '16px 0' }}>
        <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
        <input name="specialty" placeholder="Specialty" value={formData.specialty} onChange={handleChange} required />
        <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} required />
        <button type="submit">{editingId ? 'Update' : 'Add'} Doctor</button>
      </form>

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr><th>Name</th><th>Specialty</th><th>Phone</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {doctors.length === 0 ? (
            <tr><td colSpan="4">No doctors found.</td></tr>
          ) : (
            doctors.map((d) => (
              <tr key={d.id}>
                <td>{d.fullName}</td>
                <td>{d.specialty}</td>
                <td>{d.phone}</td>
                <td>
                  <button onClick={() => handleEdit(d)}>Edit</button>
                  <button onClick={() => handleDelete(d.id)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Doctors