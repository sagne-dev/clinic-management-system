import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Patients from './pages/Patients'
import AddPatient from './pages/AddPatient'
import PatientDetails from './pages/PatientDetails'
import EditPatient from './pages/EditPatient'
import Doctors from './pages/Doctors'
import Appointments from './pages/Appointments'
import Login from './pages/Login'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="patients" element={<Patients />} />
        <Route path="doctors" element={<h1>Doctors</h1>} />
        <Route path="appointments" element={<h1>Appointments</h1>} />
        <Route path="patients/add" element={<AddPatient />} />
        <Route path="patients/:id" element={<PatientDetails />} />
        <Route path="patients/:id/edit" element={<EditPatient />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="appointments" element={<Appointments />} />
      </Route>
    </Routes>
  )
}

export default App