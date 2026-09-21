
import { useState } from 'react';
import './Navbar.css';
import {  useNavigate } from 'react-router';

type Props = {
    user: string
}

export const Navbar = ({user}:Props) => {
    const navigate = useNavigate()
  const [search, setSearch] = useState('');


  const handleSearch = (e: { key: string; }) => {
    // Si se presiona Enter en el input
    if (e.key === 'Enter') {
      console.log('Buscando:', search);
    }
  };

  const handleSearchClick = () => {
    console.log('Buscando:', search);
  };
  const handleRedireccionar = (url :string) => {
    navigate(url)
  }

  console.log("nombre: " ,user)
  return (
    
    <div className="navbar-container">
      
    
      <div className="navbar-content">
        
       
        <div className="navbar-logo" >
          <a href="#">
            <img 
              src="https://http2.mlstatic.com/frontend-assets/ml-web-navigation/ui-navigation/5.22.8/mercadolibre/logo__large_plus.png" 
              alt="Mercado Libre" 
              onClick={() => handleRedireccionar("/")}

            />
          </a>
        </div>

    
        <div className="navbar-search">
          <input 
            type="text" 
            placeholder= "algunaCosa"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleSearch}
          />
          <div className="search-btn" onClick={handleSearchClick}>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              className="search-icon"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
        </div>

    
        <div className="navbar-links">
          <div className="nav-item">Categorías</div>
          <div className="divider"></div>
          {user ? <div> Logueado: {user}</div>  : <div>Crea tu cuenta | Ingresa </div> }
        </div>

      </div>

    </div>
    
  );
};


    
    

export default Navbar;