import type { Usuario } from '../../types/types';

interface EditProductProps {
    user: Usuario | null;
}

const EditProduct = ({ user }: EditProductProps) => {
    if (!user) return null;

    return (
        <div>
            <h1>Está en construcción EditProduct</h1>
        </div>
    )
}

export default EditProduct;