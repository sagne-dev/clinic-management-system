
function Input({ label, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <label>{label}</label>}
      <input
        {...props}
        style={{ padding: '8px', borderRadius: '6px', border: '1px solid #ccc' }}
      />
    </div>
  )
}

export default Input