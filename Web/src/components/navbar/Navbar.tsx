import './Navbar.css'
import { useNavigate } from 'react-router'
import type { Usuario } from '../../services/typesData/types'
import TextButton from '../button/TextButton'
import { useState } from 'react'


type Props = {
  user: Usuario | null
  setUser: (user: Usuario | null) => void // Agregamos la función para actualizar el estado global
}

const Navbar = ({ user, setUser }: Props) => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')

  const handleRedirect = (url: string) => {
    navigate(url)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
  }

  const handleSearchRedirect = () => {
    if (searchTerm.trim() === '') return
    navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}&page=0`)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearchRedirect()
    }
  }

  // Nueva función para manejar el cierre de sesión
  const handleLogout = () => {
    localStorage.removeItem('auth-token-ml')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }

  return (
    <nav className="navbar-container">
      <div className="logo-search-wrapper">
        <img
          className="logo"
          src="/assets/logo-mercado-libre.png"
          alt="Logo de Mercado Libre"
          onClick={() => handleRedirect('/')}
        />
      
        <div className="search-bar">
          <input
            className="search-bar__input"
            type="text"
            placeholder="Buscar productos, marcas y más..."
            value={searchTerm}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />

          <img
            className="search-bar__icon"
            src="/assets/search.svg"
            alt="Buscar"
            onClick={handleSearchRedirect}
          />
        </div>
      </div>

      <div className={`menu-container ${user ? 'logged-in' : 'logged-out'}`}>
        <TextButton onClick={() => handleRedirect('/categories')}>
          Categorías
        </TextButton>

        <img className="menu-line" src="/assets/line.svg" alt="" />

        {user ? (
          <>
            <TextButton onClick={() => handleRedirect('/users')}>
              {user.name}
            </TextButton>

            <img
              className="icon-shopping-cart"
              onClick={() => handleRedirect('/cart')}
              src="/assets/shopping-cart.svg"
              alt="Carrito"
            />
            
            {/* Agregamos el botón de cerrar sesión reutilizando tu componente TextButton */}
            <TextButton onClick={handleLogout}>
              Salir
            </TextButton>
          </>
        ) : (
          <>
            <TextButton onClick={() => handleRedirect('/register')}>
              Crea tu Cuenta
            </TextButton>

            <TextButton onClick={() => handleRedirect('/login')}>
              Ingresa
            </TextButton>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar