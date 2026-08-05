import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getPatients } from '../api/patients'
import Table from '../components/ui/Table'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

function Patients() {
  const [patients, setPatients] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPatients()
      .then(setPatients)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const filteredPatients = patients.filter((p) =>
    p.fullName.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  )

  if (loading) return <p>Loading patients...</p>
  if (error) return <p>Error: {error}</p>

  return (
    <div>
      <h1>Patients</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', margin: '16px 0' }}>
        <Input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Link to="/patients/add">
          <Button>+ Add Patient</Button>
        </Link>
      </div>

      <Table headers={['Name', 'Age', 'Gender', 'Phone', 'Blood Type', 'Actions']}>
        {filteredPatients.length === 0 ? (
          <tr><td colSpan="6" style={{ padding: '10px' }}>No patients found.</td></tr>
        ) : (
          filteredPatients.map((p) => (
            <tr key={p._id}>
              <td style={{ padding: '10px' }}>{p.fullName}</td>
              <td style={{ padding: '10px' }}>{p.age}</td>
              <td style={{ padding: '10px' }}>{p.gender}</td>
              <td style={{ padding: '10px' }}>{p.phone}</td>
              <td style={{ padding: '10px' }}>{p.bloodType}</td>
              <td style={{ padding: '10px' }}><Link to={`/patients/${p._id}`}>View</Link></td>
            </tr>
          ))
        )}
      </Table>
    </div>
  )
}

export default Patients