
function Card({ children }) {
  return (
    <div style={{ background: '#fff', borderRadius: '8px', padding: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
      {children}
    </div>
  )
}

export default Card