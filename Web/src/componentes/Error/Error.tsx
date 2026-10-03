import mantenimiento_image from '../../assets/mantenimiento.jpg'
import './Error.css'

const Error = () => {
  return (
    <div className="error-image-container">
      <img src={mantenimiento_image} alt="Mantenimiento" className="error-image" />
      <p className="error-message">Estamos en mantenimiento. Por favor, Intentelo mas tarde.</p>
    </div>
  )
}

export default Error