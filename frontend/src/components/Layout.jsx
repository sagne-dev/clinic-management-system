import { Link, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="app-layout" style={{ display: 'flex', minHeight: '100vh' }}>
      <aside className="app-sidebar" style={{ width: '200px', background: '#1f2028', color: '#fff', padding: '16px' }}>
        <h2>Clinic</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Link to="/" style={{ color: '#fff' }}>Dashboard</Link>
          <Link to="/patients" style={{ color: '#fff' }}>Patients</Link>
          <Link to="/doctors" style={{ color: '#fff' }}>Doctors</Link>
          <Link to="/appointments" style={{ color: '#fff' }}>Appointments</Link>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: '24px' }}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout