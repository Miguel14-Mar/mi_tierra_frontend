import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export default function MenuActualizar() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [categoria, setCategoria] = useState('')
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [precio, setPrecio] = useState<number>(0)
  const [cargando, setCargando] = useState(true)
  const [msg, setMsg] = useState('')

  // 🔒 Verificar autenticación
  useEffect(() => {
    const token = localStorage.getItem('token')
    if (!token) {
      navigate('/login')
    }
  }, [navigate])

  // 📥 Cargar datos del plato
  useEffect(() => {
    const cargarPlato = async () => {
      try {
        const { data } = await axios.get(`${API}/menu/${id}`)
        setCategoria(data.categoria || '')
        setNombre(data.nombre || '')
        setDescripcion(data.descripcion || '')
        setPrecio(data.precio || 0)
      } catch (e: any) {
        setMsg('Error al cargar el plato')
      } finally {
        setCargando(false)
      }
    }

    cargarPlato()
  }, [id])

  // ✏️ Actualizar plato
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      if (!token) throw new Error('Token no disponible')

      await axios.put(
        `${API}/menu/${id}`,
        { categoria, nombre, descripcion, precio },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMsg('Plato actualizado correctamente')
      setTimeout(() => navigate('/menu'), 700)
    } catch (e: any) {
      setMsg(e.response?.data?.error || 'Error al actualizar el plato')
    }
  }

  if (cargando) return <p>Cargando...</p>

  return (
    <section className="update-container">
      <h2 className="title">Editar Plato</h2>
      <form className="form" onSubmit={onSubmit}>
        <div className="field">
          <label>Categoría</label>
          <input
            className="input"
            value={categoria}
            onChange={e => setCategoria(e.target.value)}
            required
            placeholder="Ej: Entrantes"
          />
        </div>
        <div className="field">
          <label>Nombre</label>
          <input
            className="input"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
            placeholder="Ej: Ensalada César"
          />
        </div>
        <div className="field">
          <label>Descripción</label>
          <textarea
            className="textarea"
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
            required
            placeholder="Descripción del plato"
          />
        </div>
        <div className="field">
          <label>Precio</label>
          <input
            className="input"
            type="number"
            value={precio}
            onChange={e => setPrecio(Number(e.target.value))}
            required
            min={0}
            step={0.01}
          />
        </div>
        <div className="actions">
          <button className="btn btn-primary" type="submit">Guardar cambios</button>
        </div>
        {msg && <p className="msg">{msg}</p>}
      </form>
    </section>
  )
}
