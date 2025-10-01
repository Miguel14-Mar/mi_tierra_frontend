import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import type { Plato } from '../../modelos/Plato'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export default function MenuAdmin() {
  const [platos, setPlatos] = useState<Plato[]>([])
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  // 🔒 Verificar si hay token al cargar la vista
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login') // Redirige si no hay sesión
    } else {
      cargar() // Si hay token, carga los platos
    }
  }, [navigate])

  // 📥 Cargar todos los platos
  const cargar = async () => {
    try {
      const { data } = await axios.get(`${API}/menu`)
      setPlatos(data)
    } catch (e: any) {
      setMsg('Error al cargar el menú')
    }
  }

  // ❌ Eliminar un plato (requiere token)
  const eliminar = async (id?: number) => {
    if (!id) return
    if (!confirm('¿Eliminar este plato?')) return

    try {
      const token = localStorage.getItem('token')
      if (!token) throw new Error('Token no disponible')

      await axios.delete(`${API}/menu/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setMsg('Plato eliminado')
      await cargar()
    } catch (e: any) {
      setMsg(e.response?.data?.error || 'Error al eliminar el plato')
    }
  }

  // 🚪 Cerrar sesión
  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <section className="admin-container">
      <header className="admin-header">
        <h2>Administrar Menú</h2>
        <div className="admin-buttons">
          <button className="btn" onClick={() => navigate('/admin/registrar')}>Registrar Admin</button>
          <button className="btn btn-outline" onClick={logout}>Cerrar Sesión</button>
        </div>
      </header>

      {msg && <p className="msg">{msg}</p>}

      <table className="menu-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Categoría</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {platos.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.categoria}</td>
              <td>{p.nombre}</td>
              <td>${p.precio}</td>
              <td className="actions">
                <Link className="btn btn-small btn-primary" to={`/menu/editar/${p.id}`}>Editar</Link>
                <button className="btn btn-small btn-danger" onClick={() => eliminar(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
