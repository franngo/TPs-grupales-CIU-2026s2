import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import type { Usuario, Product, PaginatedResponse } from '../../types/types'
import { searchProducts } from '../../services/api/search.service';
import ProductCard from '../product-card/ProductCard';
import NoResults from '../no-results/NoResults';
import '../categories/PageOfProducts.css';

interface SearchProps {
    user: Usuario | null;
}

const Search = ({ user }: SearchProps) => {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const currentPage = Number(searchParams.get('page')) || 1;

    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<PaginatedResponse<Product> | null>(null);

    useEffect(() => {
        if (!query) return;

        const fetchSearchResults = async () => {
            setIsLoading(true);
            try {
                const response = await searchProducts(query, currentPage);
                setData(response.data);
            } catch (error) {
                console.error("Error en la búsqueda:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchSearchResults();
    }, [query, currentPage]);

    useEffect(() => {
        if (query) {
            document.title = `${query} | MercadoLibre 📦`;
        }

        return () => {
            document.title = "Mercado Libre Argentina - Envíos Gratis en el día";
        };
    }, [query]);

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setSearchParams({ q: query, page: (currentPage - 1).toString() });
        }
    };

    const handleNextPage = () => {
        if (data && currentPage < data.amountOfPages) {
            setSearchParams({ q: query, page: (currentPage + 1).toString() });
        }
    };

    if (!query) return <h2>Por favor, ingresá un término de búsqueda.</h2>;

    if (isLoading) return <h2>Buscando resultados...</h2>;

    if (!data) {
        return <NoResults title={`No hay publicaciones que coincidan con tu búsqueda`} />;
    }

    if (data.amountOfPages > 0 && currentPage > data.amountOfPages) {
        return <NoResults
            title="No hay productos en esta página"
            message={`Solo existen resultados hasta la página ${data.amountOfPages}.`}
        />;
    }

    if (data.items?.length === 0) {
        return <NoResults title={`No hay publicaciones que coincidan con tu búsqueda`} />;
    }

    return (
        <div className="page-container">
            <h2 className="main-title" style={{ textTransform: 'none' }}>
                Búsqueda: {query}
            </h2>

            <div className="products-grid">
                {(data.items || []).map((product: Product) => (
                    <ProductCard key={product.id} product={product} user={user} />
                ))}
            </div>

            <div className="pagination-container">
                <button
                    onClick={handlePrevPage}
                    disabled={currentPage === 1}
                    className="pagination-btn"
                    title="Anterior"
                >
                    <span>&lt;</span> Anterior
                </button>

                <span className="page-info">{currentPage} de {data.amountOfPages}</span>

                <button
                    onClick={handleNextPage}
                    disabled={currentPage === data.amountOfPages}
                    className="pagination-btn"
                    title="Siguiente"
                >
                    Siguiente <span>&gt;</span>
                </button>
            </div>
        </div>
    );
};

export default Search;