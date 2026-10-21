import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchProducts } from "../../services/api/search.service.ts";
import type { PaginatedResponse, Product, Usuario } from "../../types/types.ts";
import NoResults from "../no-results/NoResults.tsx";
import Pagination from "../../components/pagination/Pagination.tsx";
import ProductGrid from "../../components/product-grid/ProductGrid.tsx";
import "../categories/PageOfProducts.css";

interface SearchProps {
	user: Usuario | null;
}

const Search = ({ user }: SearchProps) => {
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
				console.error("Error en la búsqueda:", error);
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

			<ProductGrid products={data.items} user={user} />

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
