import type { Usuario } from './types/types';
import { Routes, Route, Navigate } from 'react-router';
import { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import { getLoggedUser } from './services/api/user.service';
import 'react-toastify/dist/ReactToastify.css';
import { Login, Search, CategoriesById, ProductId, ProtectedRoute, EditProduct, UserById } from './components';

const App = () => {
    const [user, setUser] = useState<Usuario | null>(null);
    const [isInitializing, setIsInitializing] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await getLoggedUser();
                setUser(response.data);
            } catch {
                console.error("No hay sesión activa");
                setUser(null);
            } finally {
                setIsInitializing(false);
            }
        };

        fetchUser();
    }, []);

    if (isInitializing) {
        return <h2>Cargando sesión...</h2>;
    }

    return (
        <>
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/search' element={<Search user={user} />} />
                <Route path='/categories/:id' element={<CategoriesById user={user} />} />
                <Route path='/product/:id' element={<ProductId />} />
                <Route path='/users/:id' element={<UserById />} />

                <Route element={<ProtectedRoute user={user} />}>
                    <Route path='/editProduct/:productId' element={<EditProduct user={user} />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick pauseOnHover theme="light" />
        </>
    );
};

export default App;