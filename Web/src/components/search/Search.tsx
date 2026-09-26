import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import { searchProducts } from '../../services/api/search.service';
import '../categories/PageOfProducts.css';

const Search = () => {
    /*
        Implementaciones futuras:
            - Implementar la delegación a /product/[idProduct] al hacer click en un producto.
            - Implementar la interacción del "Me gusta", separando en un componente el Product Card.
            - Fijarse si es necesario fallar si se recibe una query vacía desde el Front.
    */

    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const currentPage = Number(searchParams.get('page')) || 1;

    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<any | null>(null);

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
    if (!data || data.items?.length === 0) return <h2>No se encontraron resultados para "{query}".</h2>;

    return (
        <div className="page-container">
            <h2 className="main-title" style={{ textTransform: 'none' }}>
                Búsqueda: {query}
            </h2>

            <div className="products-grid">
                {(data.items || []).map((product: any) => (
                    <div key={product.id} className="product-card">
                        <span className="favorite-icon">☆</span>

                        <img
                            src={product.images?.[0] || 'https://placehold.co/150'}
                            alt={product.title}
                            className="product-image"
                        />

                        <div className="product-details">
                            <h3 className="product-title">{product.title}</h3>
                            <p className="product-owner">Por {product.owner?.name}</p>
                            <p className="product-price">
                                $ {product.price.toLocaleString('es-AR')}
                            </p>

                            <p className="product-installments">
                                En 12 cuotas de $ {(product.price / 12).toLocaleString('es-AR', {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                            </p>
                        </div>
                    </div>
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