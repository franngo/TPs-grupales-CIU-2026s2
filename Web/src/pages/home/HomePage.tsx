import type { User } from '../../services/typesData/User'

import './HomePage.css'

import { useEffect, useState } from 'react'
import type { User } from '../../services/typesData/User'
import type { Product } from '../../types/types'
import { getProducts } from '../../services/api/product.service'

import Pagination from '../../componentes/Pagination/Pagination'
import './Home.css'

type Props = {
  user: User | null
  setUser: (user: User | null) => void
}

const Home = ({ user }: Props) => {
  const [products, setProducts] = useState<Product[]>([])
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [amountOfPages, setAmountOfPages] = useState<number>(1)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    setIsLoading(true)
    // Llamada a tu servicio real pasando la página actual
    getProducts(currentPage)
      .then((productosML) => {
        setProducts(productosML.products)
        setCurrentPage(productosML.currentPage)
        setAmountOfPages(productosML.amountOfPages)
      })
      .catch((e: Error) => {
        setError(e.name || 'Error al obtener productos')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [currentPage])

  if (error) {
    return (
      <main className="home-main-container">
        <Error />
      </main>
    )
  }

  return (
    <main className="home-main-container">
      
      {/* 1. Carrusel de Promociones (Hero) */}
      <section className="hero-section">
        <div className="hero-placeholder">
          Banner Promocional
        </div>
      </section>

      {/* Wrapper para centrar y limitar el ancho del contenido */}
      <div className="home-content-layout">
        
        {/* 2. Barra de Pagos */}
        <section className="payment-section">
          <div className="payment-placeholder">
            Medios de pago y promociones bancarias
          </div>
        </section>

        {/* 3. Sección de Productos con Paginación */}
        <section className="product-carousel-section">
          <div className="section-header">
            <h2>{user ? `Basado en tu última visita, ${user.name}` : 'Descubrí nuestras ofertas'}</h2>
          </div>

          {isLoading ? (
            <Loading />
          ) : (
            <Pagination
              products={products}
              user={user} 
              currentPage={currentPage}
              amountOfPages={amountOfPages}
              setCurrentPage={setCurrentPage}
            />
          )}
        </section>

        {/* 4. Categorías */}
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


