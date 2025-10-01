import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import "../../../App.css"

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

export default function Login() {
  const [usuario, setUsuario] = useState('')
  const [contrasena, setContrasena] = useState('')
  const [msg, setMsg] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false) // 🔹 estado de sesión
  const navigate = useNavigate()

  useEffect(() => {
    // cuando carga el componente, revisamos si hay token
    const token = localStorage.getItem('token')
    if (token) setIsLoggedIn(true)
  }, [])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const { data } = await axios.post(`${API}/admin/login`, { usuario, contrasena })

      // Guardar token en localStorage
      localStorage.setItem('token', data.token)
      setIsLoggedIn(true) // 🔹 actualizamos el estado

      // Navegar a la vista de administración del menú
      navigate('/menu/admin')
    } catch (error: any) {
      setMsg(error.response?.data?.error || 'Error al iniciar sesión')
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    setIsLoggedIn(false) // 🔹 actualizamos el estado
    setMsg('Sesión cerrada correctamente')
    navigate('/login')
  }

  return (
    
      <section className="login-container">
      <div className="login-content">
        <h1 className="login-title">Welcome Back!</h1>
        <p className="login-subtitle">Please enter your credentials to continue</p>

        {isLoggedIn ? (
          <div className="login-loggedin">
            <p>You are already logged in.</p>
            <button className="btn btn-outline" onClick={handleLogout}>Log Out</button>
          </div>
        ) : (
          <form className="login-form" onSubmit={onSubmit}>
            <label htmlFor="usuario" className="login-label">Usuario</label>
            <input
              id="usuario"
              className="login-input"
              value={usuario}
              onChange={e => setUsuario(e.target.value)}
              required
              placeholder="Your username"
            />

            <label htmlFor="contrasena" className="login-label">Contraseña</label>
            <input
              id="contrasena"
              type="password"
              className="login-input"
              value={contrasena}
              onChange={e => setContrasena(e.target.value)}
              required
              placeholder="Your password"
            />

            <button className="btn btn-primary" type="submit">Ingresar</button>
            {msg && <p className="login-error">{msg}</p>}
          </form>
        )}
      </div>
    </section>
  )
}
