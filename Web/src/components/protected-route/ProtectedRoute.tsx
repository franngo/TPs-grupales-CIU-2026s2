import { Navigate, Outlet } from 'react-router';
import type { Usuario } from '../../types/types';

interface Props {
    user: Usuario | null;
}

const ProtectedRoute = ({ user }: Props) => {
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;