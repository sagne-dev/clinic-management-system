import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPatientById } from '../api/patients'

function PatientDetails() {
  const { id } = useParams()
  const [patient, setPatient] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPatientById(id)
      .then(setPatient)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Loading...</p>
  if (error) return <p>Error: {error}</p>
  if (!patient) return <p>Patient not found.</p>

  return (
    <div>
      <h1>{patient.fullName}</h1>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>
      <p><strong>Phone:</strong> {patient.phone}</p>
      <p><strong>Address:</strong> {patient.address}</p>
      <p><strong>Blood Type:</strong> {patient.bloodType}</p>
      <p><strong>Medical Notes:</strong> {patient.medicalNotes}</p>
      <Link to={`/patients/${patient._id}/edit`}><button>Edit</button></Link>
      <Link to="/patients"><button>Back</button></Link>
    </div>
  )
}

export default PatientDetails