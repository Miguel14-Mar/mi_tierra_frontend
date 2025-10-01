
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Cabecera from '../../componentes/contenedor/Cabecera'
import Inicio from '../../componentes/contenedor/Inicio'
import Login from '../../componentes/contenedor/Login'
import NoEncontrado from '../../componentes/contenedor/NoEncontrado'
import MenuListar from '../../componentes/menu/MenuListar'
import MenuCrear from '../../componentes/menu/MenuCrear'
import MenuActualizar from '../../componentes/menu/MenuActualizar'
import MenuAdmin from '../../componentes/menu/MenuAdmin'
import Acerca from '../../componentes/otros/Acerca'
import RegistrarAdmin from '../../componentes/contenedor/RegistrarAdmin'

export default function Ruteo(){
  return (
    <Router>
      <Cabecera />
      <div className="container">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/menu" element={<MenuListar />} />
          <Route path="/menu/crear" element={<MenuCrear />} />
          <Route path="/menu/editar/:id" element={<MenuActualizar />} />
          <Route path="/menu/admin" element={<MenuAdmin />} />
          <Route path="/acerca" element={<Acerca />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin/registrar"element={<RegistrarAdmin/> }/>

          <Route path="*" element={<NoEncontrado />} />
        </Routes>
      </div>
    </Router>
  )
}
