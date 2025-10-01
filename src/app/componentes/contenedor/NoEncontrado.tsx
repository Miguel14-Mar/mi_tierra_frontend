
import { Link } from 'react-router-dom'
export default function NoEncontrado(){
  return (
    <section>
      <h2>404 - Página no encontrada</h2>
      <p>La ruta que buscas no existe.</p>
      <Link to="/" className="btn" style={{borderColor:'#111', color:'#111'}}>Volver al inicio</Link>
    </section>
  )
}
