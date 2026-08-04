import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<h1>Dashboard</h1>} />
        <Route path="patients" element={<h1>Patients</h1>} />
        <Route path="doctors" element={<h1>Doctors</h1>} />
        <Route path="appointments" element={<h1>Appointments</h1>} />
      </Route>
    </Routes>
  )
}

export default App