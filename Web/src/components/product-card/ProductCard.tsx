import { useState } from 'react';
import { useNavigate } from 'react-router';

interface Product {
    id: string;
    title: string;
    price: number;
    images?: string[];
    owner?: { name: string };
}

interface ProductCardProps {
    product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
    const [isFavorite, setIsFavorite] = useState(false);
    const navigate = useNavigate();

    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsFavorite(!isFavorite);
        // Pendiente: llamada al endpoint del like
    };

    const handleCardClick = () => {
        navigate(`/product/${product.id}`);
    };

    return (
        <div
            className="product-card"
            onClick={handleCardClick}
            style={{ cursor: 'pointer' }}
        >
            <span
                className={`favorite-icon ${isFavorite ? 'active' : ''}`}
                onClick={handleFavoriteClick}
            >
                {isFavorite ? '★' : '☆'}
            </span>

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
    );
};

export default ProductCard;