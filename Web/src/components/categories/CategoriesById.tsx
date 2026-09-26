import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { getCategories, getCategoriesById } from '../../services/api/categories.service';
import './CategoriesById.css';

const CategoriesById = () => {
    /*
        Cosas a mejorar de esto:
            - El boton de "me gusta" no tiene funcionalidad, ¿debería desde este componente?
            - Hacer click en un producto no tiene ningún efecto, ¿es correcto?

            - Habría que agregar una página 404 para cuando alguien consulta algo que no tiene sentido.
            - ¿Debería hacer falta un arreglo de estilos cuando se agregue la Navbar?
    */
    const { id } = useParams<{ id: string }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = Number(searchParams.get('page')) || 1;

    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<any | null>(null);
    const [categoryName, setCategoryName] = useState<string>("Categoría");

    useEffect(() => {
        if (!id) return;

        const fetchCategoryName = async () => {
            try {
                const response = await getCategories();
                const foundCategory = response.data.find(
                    (cat: { id: string, name: string }) => cat.id === id
                );
                if (foundCategory) {
                    setCategoryName(foundCategory.name);
                }
            } catch (error) {
                console.error("Error al buscar el nombre de la categoría:", error);
            }
        };

        fetchCategoryName();
    }, [id]);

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
                <img
                    src={`/categories-icons/${id}.png`}
                    alt={`Ícono de ${categoryName}`}
                    className="category-icon"
                    onError={(e) => {
                        e.currentTarget.src = '/categories-icons/default.png';
                    }}
                />
                {categoryName}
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

export default CategoriesById;