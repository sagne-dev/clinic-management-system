import './Card.css'

function Card({ children, icon: Icon, accent = 'primary', className = '' }) {
  return (
    <div className={`card ${className}`}>
      {Icon && (
        <div className={`card-icon card-icon-${accent}`}>
          <Icon size={22} />
        </div>
      )}
      <div className="card-body">{children}</div>
    </div>
  )
}

export default Card