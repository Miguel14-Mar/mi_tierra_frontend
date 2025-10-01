
import { Link } from 'react-router-dom'


export default function Inicio(){
  return (
    <section className="inicio-container">
      <div className="inicio-left">
      {/* <img src={} alt="Personas con gafas" /> */}
      </div>
      
      <div className="inicio-right">
        <h1>Mi Tierra Fast Food</h1>
        <p>¡Bienvenidos a Mi Tierra! Sabores auténticos, ingredientes frescos y el mejor menú típico para compartir.</p>
        <div className="inicio-actions">
          <Link to="/menu" className="btn btn-outline">Ver Menú</Link>
          <Link to="/menu/crear" className="btn btn-primary">Registrar Plato</Link>
        </div>
      </div>
    </section>
  )
}
