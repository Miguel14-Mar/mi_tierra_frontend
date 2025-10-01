
import { Link } from 'react-router-dom'
import Milogo from '../../../assets/img/Mitierra.png';

export default function Cabecera(){
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="brand">
          <img src={Milogo} alt="El Logo" style={{ height: '40px' }} />
        </Link>
      </div>
      <div className="navbar-center">
        <Link to="/" className="nav-link">Inicio</Link>
        <div className="dropdown">
          <button className="dropdown-btn nav-link">Menú ▾</button>
          <div className="dropdown-menu">
            <Link to="/menu">Listar Menú</Link>
            <Link to="/menu/crear">Registrar Menú</Link>
            <Link to="/menu/admin">Administrar Menú</Link>
          </div>
        </div>
        <Link to="/acerca" className="nav-link">Acerca</Link>
      </div>
      <div className="navbar-right">
        {/* Aquí podrías agregar iconos o elementos a la derecha si se desea más tarde */}
      </div>
    </nav>
  )
}
