
function Button({ children, variant = 'primary', ...props }) {
  const styles = {
    primary: { background: '#3b82f6', color: '#fff' },
    danger: { background: '#ef4444', color: '#fff' },
    secondary: { background: '#e5e7eb', color: '#1f2028' },
  }

  return (
    <button
      {...props}
      style={{
        padding: '8px 14px',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        ...styles[variant],
      }}
    >
      {children}
    </button>
  )
}

export default Button