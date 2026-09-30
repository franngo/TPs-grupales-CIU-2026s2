import { useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router';
import { toast } from 'react-toastify';
import type { Usuario, Product, PaginatedResponse } from '../../types/types'
import { getCategories, getCategoriesById } from '../../services/api/categories.service';
import NoResults from '../no-results/NoResults';
import ProductCard from '../product-card/ProductCard'
import './PageOfProducts.css';

interface CategoriesByIdProps {
    user: Usuario | null;
}

const CategoriesById = ({ user }: CategoriesByIdProps) => {
    const { id } = useParams<{ id: string }>();
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = Number(searchParams.get('page')) || 1;

    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState<PaginatedResponse<Product> | null>(null);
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

    useEffect(() => {
        if (categoryName !== "Categoría") {
            const formattedName = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
            document.title = `${formattedName} | MercadoLibre 📦`;
        }

        return () => {
            document.title = "Mercado Libre Argentina - Envíos Gratis en el día";
        };
    }, [categoryName]);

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

    if (!data) {
        return <NoResults title="La categoría no existe" />;
    }

    if (data.amountOfPages > 0 && currentPage > data.amountOfPages) {
        return <NoResults
            title="No hay productos en esta página"
            message={`Solo existen resultados hasta la página ${data.amountOfPages}.`}
        />;
    }

    if (data.items?.length === 0) {
        return <NoResults title="La categoría no existe" />;
    }

    return (
        <div className="page-container">
            <h2 className="main-title">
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

export default CategoriesById;