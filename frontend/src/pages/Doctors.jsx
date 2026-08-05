import { useState, useEffect } from 'react'
import { getDoctors, createDoctor, updateDoctor, deleteDoctor } from '../api/doctors'

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({ fullName: '', specialty: '', phone: '' })
  const [editingId, setEditingId] = useState(null)

  const loadDoctors = () => {
    setLoading(true)
    getDoctors()
      .then(setDoctors)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }

  useEffect(() => { loadDoctors() }, [])

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await updateDoctor(editingId, formData)
        setEditingId(null)
      } else {
        await createDoctor(formData)
      }
      setFormData({ fullName: '', specialty: '', phone: '' })
      loadDoctors()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleEdit = (doctor) => {
    setFormData({ fullName: doctor.fullName, specialty: doctor.specialty, phone: doctor.phone })
    setEditingId(doctor._id)
  }

  const handleDelete = async (id) => {
    try {
      await deleteDoctor(id)
      loadDoctors()
    } catch (err) {
      setError(err.message)
    }
  }

  if (loading) return <p>Loading doctors...</p>

  return (
    <div>
      <h1>Doctors</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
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
              <tr key={d._id}>
                <td>{d.fullName}</td>
                <td>{d.specialty}</td>
                <td>{d.phone}</td>
                <td>
                  <button onClick={() => handleEdit(d)}>Edit</button>
                  <button onClick={() => handleDelete(d._id)}>Delete</button>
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