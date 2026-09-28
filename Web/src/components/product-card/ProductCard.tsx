import { useState } from 'react';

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
    /*
        Implementaciones futuras:
            - Revisar las dos interfaces (Product y ProductCardProps) y verificar que son las necesarias.
    */

    const [isFavorite, setIsFavorite] = useState(false);

    const handleFavoriteClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsFavorite(!isFavorite);
        // toggleFavoriteService(product.id, !isFavorite); A futuro: Llamada a la API para guardar el favorito
    };

    return (
        <div className="product-card">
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