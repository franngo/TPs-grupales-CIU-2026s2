import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { getCategories, getCategoriesById } from "../../services/api/categories.service.ts";
import type { PaginatedResponse, Product, Usuario } from "../../types/types.ts";
import {
	NoResults,
	Pagination,
	ProductGrid
} from "../../components";
import "../categories/PageOfProducts.css";
import "./CategoriesById.css";
import { toast } from "react-toastify";

interface CategoriesByIdProps {
	user: Usuario | null;
	setUser: (user: Usuario | null) => void
}

const CategoriesById = ({ user, setUser }: CategoriesByIdProps) => {
	const { id } = useParams<{ id: string }>();
	const [searchParams, setSearchParams] = useSearchParams();
	const currentPage = Number(searchParams.get("page")) || 1;

	const [isLoading, setIsLoading] = useState(true);
	const [data, setData] = useState<PaginatedResponse<Product> | null>(null);
	const [categoryName, setCategoryName] = useState<string>("Categoría");

	useEffect(() => {
		if (!id) return;

		const fetchCategoryName = async () => {
			try {
				const categories = await getCategories();
				const foundCategory = categories.find(
					(cat: { id: string; name: string }) => cat.id === id,
				);
				if (foundCategory) {
					setCategoryName(foundCategory.name);
				}
			} catch (error) {
				if (error.response) {
					const errorMessage = error.response.data.error;
					toast.error(errorMessage);
					return;
				}

				//default:
				toast.error("Error al buscar el nombre de la categoría");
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
				if (error.response) {
					const errorMessage = error.response.data.error;
					toast.error(errorMessage);
					return;
				}

				//default:
				toast.error("Error al cargar categoría");
			} finally {
				setIsLoading(false);
			}
		};

		fetchCategoryData();
	}, [id, currentPage]);

	useEffect(() => {
		if (categoryName !== "Categoría") {
			const formattedName =
				categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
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
		return (
			<NoResults
				title="No hay productos en esta página"
				message={`Solo existen resultados hasta la página ${data.amountOfPages}.`}
			/>
		);
	}

	if (data.items?.length === 0) {
		return <NoResults title="La categoría no existe" />;
	}

	return (
		<div className="page-container">
			<h2 className="main-title category-title">
				<img
					src={`/categories-icons/${id}.svg`}
					alt={`Ícono de ${categoryName}`}
					className="category-icon"
				/>
				{categoryName}
			</h2>

			<ProductGrid products={data.items} user={user} setUser={setUser} />

			<Pagination
				currentPage={currentPage}
				totalPages={data.amountOfPages}
				onPrevPage={handlePrevPage}
				onNextPage={handleNextPage}
			/>
		</div>
	);
};

export default CategoriesById;
