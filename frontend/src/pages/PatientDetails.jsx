
import { useParams, Link } from 'react-router-dom'
import { mockPatients } from '../data/mockData'

function PatientDetails() {
  const { id } = useParams()
  // TODO: replace with GET /api/patients/:id
  const patient = mockPatients.find((p) => p.id === Number(id))

  if (!patient) return <p>Patient not found.</p>

  return (
    <div>
      <h1>{patient.fullName}</h1>
      <p><strong>Age:</strong> {patient.age}</p>
      <p><strong>Gender:</strong> {patient.gender}</p>
      <p><strong>Phone:</strong> {patient.phone}</p>
      <p><strong>Blood Type:</strong> {patient.bloodType}</p>
      <Link to={`/patients/${patient.id}/edit`}>
        <button>Edit</button>
      </Link>
      <Link to="/patients"><button>Back</button></Link>
    </div>
  )
}

export default PatientDetails