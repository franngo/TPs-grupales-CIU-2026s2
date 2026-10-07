import type { Usuario } from './types/types';
import { Routes, Route } from 'react-router';
import { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import { getLoggedUser } from './services/api/user.service';
import 'react-toastify/dist/ReactToastify.css';
import { Login, Search, CategoriesById, NoResults, ProductId, ProtectedRoute, EditProduct, UserById} from './components';
import Home from './components/home/HomePage';
import Navbar from './components/navbar/Navbar';

const App = () => {
    const [user, setUser] = useState<Usuario | null>(null);
    const [isInitializing, setIsInitializing] = useState(true);
    const tokenUser = localStorage.getItem('token')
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
        <Navbar user={user} /> 
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/search' element={<Search user={user} />} />
                <Route path='/categories/:id' element={<CategoriesById user={user} />} />
                <Route path='/product/:id' element={<ProductId />} />
                <Route path='/users/:id' element={<UserById />} />
                <Route path="/" element={<Home loggedUser={user}  />} />
                <Route element={<ProtectedRoute user={user} />}>
                    <Route path='/editProduct/:productId' element={<EditProduct user={user} />} />
                </Route>

                <Route path="*" element={<NoResults />} />
            </Routes>

            <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar={false} newestOnTop={false} closeOnClick pauseOnHover theme="light" />
        </>
    );
};

export default App;