import type { Product, SimpleProduct, Usuario } from "../../types/types";
import ProductCard from "../product-card/ProductCard";
import "./ProductGrid.css";

interface ProductGridProps {
	products: Product[] | SimpleProduct[];
	user: Usuario | null;
	setUser: (user: Usuario | null) => void
}

const ProductGrid = ({ products, user, setUser}: ProductGridProps) => {
	if (!products || products.length === 0) return null;

	return (
		<div className="products-grid">
			{products.map((product) => (
				<ProductCard key={product.id} product={product} user={user} setUser={setUser} />
			))}
		</div>
	);
};

export default ProductGrid;
