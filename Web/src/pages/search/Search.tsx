import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchProducts } from "../../services/api/search.service.ts";
import type { PaginatedResponse, Product, Usuario } from "../../types/types.ts";
import {
	NoResults,
	Pagination,
	ProductGrid
} from "../../components";
import "../categories/PageOfProducts.css";
import { toast } from "react-toastify";

interface SearchProps {
	user: Usuario | null;
	setUser: (user: Usuario | null) => void
}

const Search = ({ user, setUser }: SearchProps) => {
	const [searchParams, setSearchParams] = useSearchParams();
	const query = searchParams.get("q") || "";
	const currentPage = Number(searchParams.get("page")) || 1;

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
				//si el error es de conexión, por ejemplo, y no un error controlado dado por la API, no habrá error.response
				if (error.response) {
					const errorMessage = error.response.data.error;
					toast.error(errorMessage);
					return;
				}

				//default:
				toast.error("Hubo un error al buscar.");
			} finally {
				setIsLoading(false);
			}
		};

		fetchSearchResults();
	}, [query, currentPage]);

	useEffect(() => {
		if (query) {
			document.title = `${query} | MercadoLibre`;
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
		return (
			<NoResults title={`No hay publicaciones que coincidan con tu búsqueda`} />
		);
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
		return (
			<NoResults 
				title={`No hay publicaciones que coincidan con tu búsqueda`}
				message={"Revisá la ortografía de la palabra o intentá navegar usando el menú de categorías."} />
		);
	}

	return (
		<div className="page-container">
			<h2 className="main-title">Búsqueda: {query}</h2>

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

export default Search;
