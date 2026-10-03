import type { User } from '../../services/typesData/types.tsx'

import './HomePage.css'
import type { Product } from '../../services/typesData/types.tsx' /* preguntar... */
import { useEffect, useState } from 'react'
import Error from '../../componentes/Error/Error'
import { getProducts } from '../../services/api/product.service.tsx'
import ProductCard from '../../componentes/product-card/ProductCard'
import Pagination from '../../componentes/Pagination/Pagination'
import Loading from '../../componentes/Loading/Loading'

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

    getProducts(currentPage)
      .then((response) => {
        // Si tu servicio devuelve la respuesta de Axios, usa response.data.products
        // Si tu servicio ya hace un "return response.data", usa response.products
        setProducts(response.data.products || [])
        setAmountOfPages(response.data.amountOfPages || 1) 
      })
      .catch((e: any) => {
        setError(e.name || 'Error al obtener productos')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [currentPage])

  const handleNextPage = () => {
    if (currentPage < amountOfPages) {
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1)
    }
  }

  if (error) {
    return (
      <main className="home-main-container">
        <Error />
      </main>
    )
  }

  return (
    <main className="home-main-container">
      <div className="home-content-wrapper">
        
        {isLoading ? (
          <Loading />
        ) : (
          <>
           
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  user={user as User} /* se supone que es el logueado */
                />
              ))}
            </div>

           
            <Pagination 
              currentPage={currentPage}
              totalPages={amountOfPages}
              onPrevPage={handlePrevPage}
              onNextPage={handleNextPage}
            />
          </>
        )}

      </div>
    </main>
  )
}

export default Home

