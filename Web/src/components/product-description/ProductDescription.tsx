interface ProductDescriptionProps {
    productDescription: string | undefined;
}

const ProductDescription = ({ productDescription } : ProductDescriptionProps) => {

    return (
        <><h2>Descripción</h2><p className="description-text">{productDescription}</p></>
    );
}

export default ProductDescription;