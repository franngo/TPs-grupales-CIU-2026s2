import type { Product, Usuario } from '../../types/types';
import ProductCard from '../product-card/ProductCard';
import './ProductGrid.css';

interface ProductGridProps {
    products: Product[];
    user: Usuario | null;
}

const ProductGrid = ({ products, user }: ProductGridProps) => {
    if (!products || products.length === 0) return null;

    return (
        <div className="products-grid">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} user={user} />
            ))}
        </div>
    );
};

export default ProductGrid;