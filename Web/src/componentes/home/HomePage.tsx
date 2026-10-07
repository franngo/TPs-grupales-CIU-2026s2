import type {  Usuario } from '../../services/typesData/types.tsx'
import './HomePage.css'
import type { Product } from '../../services/typesData/types.tsx' /* preguntar... */
import { useEffect, useState } from 'react'
import Error from '../Error/Error.tsx'
import { getProducts } from '../../services/api/product.service.tsx'
import ProductCard from '../product-card/ProductCard.tsx'
import Pagination from '../Pagination/Pagination.tsx'
import Loading from '../Loading/Loading.tsx'

type Props = {
  loggedUser: Usuario | null
  setLoggedUser: (user: Usuario | null) => void
}

const Home = ({ loggedUser, setLoggedUser }: Props) => {
  const [products, setProducts] = useState<Product[]>([])
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [amountOfPages, setAmountOfPages] = useState<number>(1)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    getProducts(currentPage)
      .then((response) => {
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
      setIsLoading(true)
      setCurrentPage((prev) => prev + 1)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setIsLoading(true)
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
                  user={loggedUser} /* <--- Usamos loggedUser aquí */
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
