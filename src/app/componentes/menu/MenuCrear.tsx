import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export default function MenuCrear() {
  const [categoria, setCategoria] = useState('')
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [precio, setPrecio] = useState<number>(0)
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  // 🔒 Verificar que el usuario esté autenticado
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login') // Redirige al login si no hay token
    }
  }, [navigate])

  // 🚪 Cerrar sesión
  const logout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      if (!token) throw new Error('Token no disponible')

      // 🔐 Enviar el token en el header Authorization
      await axios.post(
        `${API}/menu`,
        { categoria, nombre, descripcion, precio },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      setMsg('Plato agregado correctamente')
      setTimeout(() => navigate('/menu'), 700)
    } catch (e: any) {
      setMsg(e.response?.data?.error || 'Error al crear el plato')
    }
  }

  return (
    <section className="menu-crear">
      <header className="menu-header">
        <nav className="navbar">
          <div className="logo" onClick={() => navigate('/')}>
            <svg height="32" width="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="16" y1="12" x2="12" y2="8" />
              <line x1="12" y1="8" x2="8" y2="12" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          </div>
          <ul className="nav-links">
            <li><button className="nav-button" onClick={() => navigate('/admin/registrar')}>Registrar Admin</button></li>
            <li><button className="nav-button" onClick={logout}>Cerrar Sesión</button></li>
          </ul>
        </nav>
      </header>

      <main className="menu-content">
        <div className="form-container">
          <h2>Registrar Menú</h2>

          <form className="form" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="categoria">Categoría</label>
              <input
                id="categoria"
                value={categoria}
                onChange={e => setCategoria(e.target.value)}
                required
                placeholder="Ej. Entrantes"
              />
            </div>
            <div className="field">
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                required
                placeholder="Nombre del plato"
              />
            </div>
            <div className="field">
              <label htmlFor="descripcion">Descripción</label>
              <textarea
                id="descripcion"
                value={descripcion}
                onChange={e => setDescripcion(e.target.value)}
                required
                placeholder="Descripción del plato"
              />
            </div>
            <div className="field">
              <label htmlFor="precio">Precio</label>
              <input
                type="number"
                id="precio"
                value={precio}
                onChange={e => setPrecio(Number(e.target.value))}
                required
                min="0"
                step="0.01"
                placeholder="Precio en $"
              />
            </div>
            <button className="btn-submit" type="submit">Guardar</button>
            {msg && <p className="message">{msg}</p>}
          </form>
        </div>
        <div className="image-side">
          {/* Puedes agregar una imagen decorativa o ilustrativa si quieres */}
          {/* <img src="/path-to-image.jpg" alt="Delicious food" /> */}
        </div>
      </main>
    </section>
  )
}
