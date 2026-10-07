import './Navbar.css'
import { useNavigate } from 'react-router'
import icon_logo from '../../assets/logo-mercado-libre.png'
import icon_shopping_cart from '../../assets/shopping-cart.svg'
import icon_line from '../../assets/line.svg'
import icon_search from '../../assets/search.svg'
import type {  Usuario } from '../../services/typesData/types'
import TextButton from '../Button/Botton/TextBotton'
import { useState } from 'react'

type Props = {
  user: Usuario | null
}

const Navbar = ({ user }: Props) => {
  const navigate = useNavigate()

  const [searchTerm, setSearchTerm] = useState('')

  const handleRedirect = (url: string) => {
    navigate(url)
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearchTerm(e.target.value)
  }

  const handleSearchRedirect = () => {
    if (searchTerm.trim() === '') return
         
    navigate(
      `/search?q=${encodeURIComponent(searchTerm.trim())}&page=0`
    )


  }

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Enter') {
      handleSearchRedirect()
    }
  }

  return (
    <nav className="navbar-container">

      <div className="logo-search-wrapper">
      
        <img
          className="logo"
          src={icon_logo}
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
            src={icon_search}
            alt="Buscar"
            onClick={handleSearchRedirect}
          />

        </div>

      </div>

      <div
        className={`menu-container ${
          user ? 'logged-in' : 'logged-out'
        }`}
      >

        <TextButton
          onClick={() => handleRedirect('/categories')}
        >
          Categorías
        </TextButton>

        <img
          className="menu-line"
          src={icon_line}
          alt=""
        />

        {user ? (
          <>
            <TextButton
              onClick={() => handleRedirect('/user')}
            >
              {user.name}
            </TextButton>

            <img
              className="icon-shopping-cart"
              onClick={() => handleRedirect('/cart')}
              src={icon_shopping_cart}
              alt="Carrito"
            />
          </>
        ) : (
          
          <>
            <TextButton
              onClick={() => handleRedirect('/register')}
            >
              Crea tu Cuenta
            </TextButton>

            <TextButton
              onClick={() => handleRedirect('/login')}
            >
              Ingresa
            </TextButton>
          </>
        )}

      </div>

    </nav>
  )
}

export default Navbar