import type { Usuario } from '../../types/types';

interface EditProductProps {
    user: Usuario | null;
}

const EditProduct = ({ user }: EditProductProps) => {
    if (!user) return null;

    return (
        <div>
            <h1>Editando producto del usuario: {user.id}</h1>
        </div>
    )
}

export default EditProduct;