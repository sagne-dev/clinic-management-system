
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { mockPatients } from '../data/mockData'

function EditPatient() {
  const { id } = useParams()
  const navigate = useNavigate()
  const existing = mockPatients.find((p) => p.id === Number(id))

  const [formData, setFormData] = useState({
    fullName: existing?.fullName || '',
    age: existing?.age || '',
    gender: existing?.gender || 'Male',
    phone: existing?.phone || '',
    bloodType: existing?.bloodType || '',
  })

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: replace with PUT/PATCH request to /api/patients/:id
    console.log('Updated patient:', formData)
    alert('Patient updated (mock only)')
    navigate(`/patients/${id}`)
  }

  if (!existing) return <p>Patient not found.</p>

  return (
    <div>
      <h1>Edit Patient</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input name="fullName" value={formData.fullName} onChange={handleChange} required />
        <input name="age" type="number" value={formData.age} onChange={handleChange} required />
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option>Male</option>
          <option>Female</option>
        </select>
        <input name="phone" value={formData.phone} onChange={handleChange} required />
        <input name="bloodType" value={formData.bloodType} onChange={handleChange} />
        <button type="submit">Update Patient</button>
      </form>
    </div>
  )
}

export default EditPatient