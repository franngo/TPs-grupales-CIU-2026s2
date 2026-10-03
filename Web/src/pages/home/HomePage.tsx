import type { User } from '../../services/typesData/User'

import './HomePage.css'

// Idealmente, importarías estos componentes desde una carpeta de UI
// import HeroSlider from '../componentes/HeroSlider'
// import PaymentMethodsBar from '../componentes/PaymentMethodsBar'
// import ProductSlider from '../componentes/ProductSlider'

type Props = {
  user: User | null
  setUser: (user: User | null) => void
}

const Home = ({ user, setUser }: Props) => {
  return (
    <main className="home-main-container">
      {/* 1. Carrusel de Promociones */}
      <section className="hero-section">
        <div className="hero-placeholder">
          {/* <HeroSlider /> */}
          <p>Carrusel de Imágenes Promocionales</p>
        </div>
      </section>

     
      <div className="home-content-layout">
        
        
        <section className="payment-section">
          {/* <PaymentMethodsBar /> */}
          <div className="payment-placeholder">
            Medios de pago y promociones bancarias
          </div>
        </section>

       
        <section className="product-carousel-section">
          <div className="section-header">
            <h2>{user ? `Visto recientemente por ${user.name}` : 'Ofertas de la semana'}</h2>
            <a href="/offers" className="see-more-link">Ver todas</a>
          </div>
          
          <div className="products-slider">
            
            <div className="product-card-placeholder">Producto 1</div>
            <div className="product-card-placeholder">Producto 2</div>
            <div className="product-card-placeholder">Producto 3</div>
            <div className="product-card-placeholder">Producto 4</div>
            <div className="product-card-placeholder">Producto 5</div>
          </div>
        </section>

    
        <section className="categories-section">
          <h2>Te puede interesar</h2>
          <div className="categories-grid">
          
            <div className="category-card-placeholder">Tecnología</div>
            <div className="category-card-placeholder">Hogar</div>
            <div className="category-card-placeholder">Deportes</div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Home



