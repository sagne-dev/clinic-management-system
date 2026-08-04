import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockPatients } from '../data/mockData'
import Table from '../components/ui/Table'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

function Patients() {
  // TODO: replace mockPatients with a fetch() to GET /api/patients later
  const [patients] = useState(mockPatients)
  const [search, setSearch] = useState('')

  const filteredPatients = patients.filter((p) =>
    p.fullName.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  )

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
          <tr>
            <td colSpan="6" style={{ padding: '10px' }}>No patients found.</td>
          </tr>
        ) : (
          filteredPatients.map((p) => (
            <tr key={p.id}>
              <td style={{ padding: '10px' }}>{p.fullName}</td>
              <td style={{ padding: '10px' }}>{p.age}</td>
              <td style={{ padding: '10px' }}>{p.gender}</td>
              <td style={{ padding: '10px' }}>{p.phone}</td>
              <td style={{ padding: '10px' }}>{p.bloodType}</td>
              <td style={{ padding: '10px' }}>
                <Link to={`/patients/${p.id}`}>View</Link>
              </td>
            </tr>
          ))
        )}
      </Table>
    </div>
  )
}

export default Patients