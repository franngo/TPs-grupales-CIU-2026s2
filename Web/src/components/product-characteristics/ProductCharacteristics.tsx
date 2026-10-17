import type { Characteristic } from "../../types/types.ts";

interface ProductCharacteristicsProps {
    productCharacteristics: Characteristic[];
}

const ProductCharacteristics = ({ productCharacteristics } : ProductCharacteristicsProps) => {

    return (
        <div className="product-section card-box">
            <h2>Características del producto</h2>
            <div className="characteristics-grid">
                {productCharacteristics.map((char, index) => (
                    <div className="char-item" key={index}>
                        <span className="char-key">{char.name}:</span>
                        <span className="char-value">{char.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductCharacteristics;