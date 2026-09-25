import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { getCategoriesById } from '../../services/api/categories.service';
import './CategoriesById.css';

const CategoriesById = () => {
    /*
        Cosas a mejorar de esto:
            - Actualmente el nombre de la categoría está hardcodeado, habria que buscar la forma de encontrar el nombre de la categoría.
            - Lo mismo pasa con el ícono de la categoría, capaz es algo que se puede evitar poner (o asociar imagenes con nombres de categorias).
            - Hay cosas que siento que podrían evitarse, o validaciones innecesarias por todos lados. Revisar a fondo.
            - Habría que agregar una página 404 para cuando alguien consulta algo que no tiene sentido.
            - Revisar bien el tema de los DTOs creados recientemente, capaz hay cosas mal.
            - El boton de "me gusta" no tiene funcionalidad, ¿debería desde este componente?
            - Hacer click en un producto no tiene ningún efecto, ¿es correcto?
            - ¿Debería hacer falta un arreglo de estilos cuando se agregue la Navbar?
    */
    const { id } = useParams<{ id: string }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = Number(searchParams.get('page')) || 1;

    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<any | null>(null);

    useEffect(() => {
        if (!id) return;

        const fetchCategoryData = async () => {
            setIsLoading(true);
            try {
                const response = await getCategoriesById(id, currentPage);
                setData(response.data);
            } catch (error) {
                console.error("Error al cargar la categoría:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchCategoryData();
    }, [id, currentPage]);

    const handlePrevPage = () => {
        if (currentPage > 1) {
            setSearchParams({ page: (currentPage - 1).toString() });
        }
    };

    const handleNextPage = () => {
        if (data && currentPage < data.amountOfPages) {
            setSearchParams({ page: (currentPage + 1).toString() });
        }
    };

    if (isLoading) return <h2>Cargando productos...</h2>;
    if (!data) return <h2>No se encontraron productos.</h2>;

    return (
        <div className="category-container">
            <h2 className="category-title">
                <span>🚧️</span> {data.categoryName || "Categoría"}
            </h2>

            <div className="products-grid">
                {(data.items || []).map((product: any) => (
                    <div key={product.id} className="product-card">
                        <span className="favorite-icon">☆</span>

                        <img
                            src={product.images?.[0] || 'https://via.placeholder.com/150'}
                            alt={product.title}
                            className="product-image"
                        />

                        <div className="product-details">
                            <h3 className="product-title">{product.title}</h3>
                            <p className="product-owner">Por {product.owner?.name}</p>
                            <p className="product-price">$ {product.price}</p>

                            <p className="product-installments">
                                En 12 cuotas de ${(product.price / 12).toFixed(2)}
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

export default CategoriesById;