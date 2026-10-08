import { useState  } from 'react';
import { useNavigate } from 'react-router';
import type { Product,Usuario } from '../../services/typesData/types.tsx';
import { updateProductLike } from '../../services/api/product.service.ts';
import './ProductCard.css';



interface ProductCardProps {
    product: Product;
    user: Usuario | null;
}

const ProductCard = ({ user, product }: ProductCardProps) => {
    const navigate = useNavigate();

    const [isFavorite, setIsFavorite] = useState(() => {
        if (!user || !user.likedProducts) return false;
        return user.likedProducts.some((favProduct: Product) => favProduct.id === product.id);
    });

    const [prevUserId, setPrevUserId] = useState(user?.id);

    if (user?.id !== prevUserId) {
        setPrevUserId(user?.id);
        const isFav = user?.likedProducts?.some((favProduct: Product) => favProduct.id === product.id) ?? false;
        setIsFavorite(isFav);
    }

    const handleFavoriteClick = async (e: React.MouseEvent) => {
        e.stopPropagation();

        if (!user) {
            navigate('/login');
            return;
        }

        const previousState = isFavorite;
        setIsFavorite(!isFavorite);

        try {
            await updateProductLike(product.id);
        } catch (error) {
            console.error("Error al actualizar el favorito:", error);
            setIsFavorite(previousState);
        }
    };

    const handleOwnerClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (product.owner?.id) {
            navigate(`/users/${product.owner.id}`);
        }
    };

    const handleCardClick = () => {
        navigate(`/product/${product.id}`);
    };

    return (
        <div className="product-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
            <span className={`favorite-icon ${isFavorite ? 'active' : ''}`} onClick={handleFavoriteClick}>
                {isFavorite ? '★' : '☆'}
            </span>

            <img src={product.images?.[0] || 'https://placehold.co/150'} alt={product.title} className="product-image" />

            <div className="product-details">
                <h3 className="product-title">{product.title}</h3>

                <p className="product-owner">
                    Por <span
                    onClick={handleOwnerClick}
                    className="owner-link"
                    >
                    {product.owner?.name}
                    </span>
                </p>

                <p className="product-price">$ {product.price.toLocaleString('es-AR')}</p>
                <p className="product-installments">
                    En 12 cuotas de $ {(product.price / 12).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
            </div>
        </div>
    );
};

export default ProductCard;