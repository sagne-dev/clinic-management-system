
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function AddPatient() {
  const [formData, setFormData] = useState({
    fullName: '', age: '', gender: 'Male', phone: '', address: '', bloodType: '', notes: ''
  })
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: replace with POST request to /api/patients
    console.log('New patient:', formData)
    alert('Patient added (mock only)')
    navigate('/patients')
  }

  return (
    <div>
      <h1>Add Patient</h1>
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
        <textarea name="notes" placeholder="Medical Notes" value={formData.notes} onChange={handleChange} />
        <button type="submit">Save Patient</button>
      </form>
    </div>
  )
}

export default AddPatient