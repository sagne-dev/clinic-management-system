import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPatientById, updatePatient } from '../api/patients'

function EditPatient() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPatientById(id).then(setFormData).catch((err) => setError(err.message))
  }, [id])

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await updatePatient(id, formData)
      navigate(`/patients/${id}`)
    } catch (err) {
      setError(err.message)
    }
  }

  if (error) return <p>Error: {error}</p>
  if (!formData) return <p>Loading...</p>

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
        <input name="bloodType" value={formData.bloodType || ''} onChange={handleChange} />
        <button type="submit">Update Patient</button>
      </form>
    </div>
  )
}

export default EditPatient