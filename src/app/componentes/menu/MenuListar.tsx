
import { useEffect, useState } from 'react'
import axios from 'axios'
import type { Plato } from '../../modelos/Plato'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export default function MenuListar(){
  const [platos, setPlatos] = useState<Plato[]>([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    (async () => {
      try{
        const { data } = await axios.get(`${API}/menu`)
        setPlatos(data)
      }catch(e:any){
        setError('No se pudo cargar el menú. Verifica la API.')
      }finally{
        setCargando(false)
      }
    })()
  }, [])

  if(cargando) return <p>Cargando...</p>
  if(error) return <p>{error}</p>

  return (
    <section className="menu-section">
      <div className="menu-content">
        <h2 className="menu-title">Nuestro Menú</h2>
        <p className="menu-subtitle">Descubre una selección de platos deliciosos y únicos para cada ocasión.</p>
        <div className="menu-grid">
          {platos.map((p) => (
            <article key={p.id} className="menu-card">
              <span className="menu-tag">{p.categoria}</span>
              <h3 className="menu-item-name">{p.nombre}</h3>
              <p className="menu-item-description">{p.descripcion}</p>
              <strong className="menu-item-price">${p.precio}</strong>
              <div className="menu-actions">
                <button className="btn-outline">Ver detalles</button>
                <button className="btn-solid">Ordenar</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
