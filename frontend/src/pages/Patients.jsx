
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { mockPatients } from '../data/mockData'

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
        <input
          type="text"
          placeholder="Search by name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Link to="/patients/add">
          <button>+ Add Patient</button>
        </Link>
      </div>

      <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Blood Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredPatients.length === 0 ? (
            <tr>
              <td colSpan="6">No patients found.</td>
            </tr>
          ) : (
            filteredPatients.map((p) => (
              <tr key={p.id}>
                <td>{p.fullName}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.phone}</td>
                <td>{p.bloodType}</td>
                <td>
                  <Link to={`/patients/${p.id}`}>View</Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Patients