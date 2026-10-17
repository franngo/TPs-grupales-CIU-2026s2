import type { Product } from "../../types/types.ts";

interface ProductGalleryProps {
    product: Product;
    selectedImage: string
    setSelectedImage: (selectedImage: string) => void
}

const ProductGallery = ({ product, selectedImage, setSelectedImage } : ProductGalleryProps) => {

    return (
        <div className="product-gallery">
            <div className="thumbnail-list">
                {product.images?.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt={`Thumbnail ${index}`}
                        className={`thumbnail ${selectedImage === img ? "active" : ""}`}
                        onMouseEnter={() => setSelectedImage(img)}
                        onClick={() => setSelectedImage(img)}
                    />
                ))}
            </div>
            <div className="main-image-container">
                <img src={selectedImage || "https://placehold.co/400"} alt={product.title} className="main-image" />
            </div>
        </div>
    );
}

export default ProductGallery;