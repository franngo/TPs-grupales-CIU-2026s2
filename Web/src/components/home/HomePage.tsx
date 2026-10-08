import type {  Usuario } from '../../services/typesData/types.tsx'
import './HomePage.css'
import type { Product } from '../../services/typesData/types.tsx' /* preguntar... */
import { useEffect, useState } from 'react'
import Error from '../Error/Error.tsx'
import { getProducts } from '../../services/api/product.service.ts'
import Pagination from '../Pagination/Pagination.tsx'
import Loading from '../Loading/Loading.tsx'
import ProductGrid from '../product-grid/ProductGrid.tsx'

type Props = {
  loggedUser: Usuario | null
}

const Home = ({ loggedUser }: Props) => {
  const [products, setProducts] = useState<Product[]>([])
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState<number>(1)
  const [amountOfPages, setAmountOfPages] = useState<number>(1)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    getProducts(currentPage)
      .then((response) => {
        setProducts(response.items || [])      
        setAmountOfPages(response.amountOfPages || 1) 
      })
      .catch((e: any) => {
        setError(e.name || 'Error al obtener productos')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [currentPage])
  
  console.log("guarde todo",products);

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
            
            <ProductGrid products={products} user={loggedUser} />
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
