import './Navbar.css'
import { useNavigate } from 'react-router'
import icon_logo from '../../assets/logo-mercado-libre.png'
import icon_shopping_cart from '../../assets/shopping-cart.svg'
import icon_line from '../../assets/line.svg'
import type { User } from '../../services/typesData/User'


type Props = {
  user: User | null
}

const Navbar = ({ user }: Props) => {
  const navigate = useNavigate()

  const handleRedirect = (url: string) => {
    navigate(url)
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

      </div>

      <div
        className={`menu-container ${
          user ? 'logged-in' : 'logged-out'
        }`}
      >

        <button
          className="text-button"
          type="button"
          onClick={() => handleRedirect('/categories')}
        >
          Categorías
        </button>

        <img
          className="menu-line"
          src={icon_line}
          alt=""
        />

        {user ? (
          <>
            <button
              className="text-button user-button"
              type="button"
              onClick={() => handleRedirect('/user')}
            >
              {user.name}
            </button>

            <img
              className="icon-shopping-cart"
              onClick={() => handleRedirect('/cart')}
              src={icon_shopping_cart}
              alt="Carrito"
            />
          </>
        ) : (
          <>
            <button
              className="text-button user-button"
              type="button"
              onClick={() => handleRedirect('/register')}
            >
              Crea tu Cuenta
            </button>

            <button
              className="text-button user-button"
              type="button"
              onClick={() => handleRedirect('/login')}
            >
              Ingresa
            </button>
          </>
        )}

      </div>

    </nav>
  )
}

export default Navbar


/*
const Navbar = ({user}: Props) => {
  const navigate = useNavigate()
  return (
    <nav style={{ background: 'red', height: '100px' }}>
      <h1>NAVBAR {user.name}</h1>
    </nav>
  )
}
*/
