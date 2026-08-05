import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createPatient } from '../api/patients'

function AddPatient() {
  const [formData, setFormData] = useState({
    fullName: '', age: '', gender: 'Male', phone: '', address: '', bloodType: '', medicalNotes: ''
  })
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createPatient(formData)
      navigate('/patients')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div>
      <h1>Add Patient</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
        <input name="age" type="number" placeholder="Age" value={formData.age} onChange={handleChange} required />
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option>Male</option>
          <option>Female</option>
        </select>
        <input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
        <input name="address" placeholder="Address" value={formData.address} onChange={handleChange} />
        <input name="bloodType" placeholder="Blood Type (e.g. O+)" value={formData.bloodType} onChange={handleChange} />
        <textarea name="medicalNotes" placeholder="Medical Notes" value={formData.medicalNotes} onChange={handleChange} />
        <button type="submit">Save Patient</button>
      </form>
    </div>
  )
}

export default AddPatient