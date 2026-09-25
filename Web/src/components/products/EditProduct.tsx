import type { Usuario } from '../../types/types';

interface EditProductProps {
    user: Usuario;
}

const EditProduct = ({ user }: EditProductProps) => {
    return (
        <div>
            <h1>Editando producto del usuario: {user.id}</h1>
        </div>
    )
}

export default EditProduct;