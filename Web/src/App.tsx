import { Routes, Route, Navigate } from 'react-router';
import type { Usuario } from '../../types/types';
import { useState } from 'react';
import { Home, Login, Register, Search } from './components';
import './App.css'

const App = () => {
    const [user, setUser] = useState<Usuario | null>(null);
    const [cart, setCart] = useState([]);

    return (
        <>
            {/* <Navbar user={user} cartCount={cart.length} /> */}

            <Routes>
                <Route path='/' element={<Home user={user} />} />
                <Route path='/login' element={<Login setUser={setUser} />} />
                <Route path='/register' element={<Register setUser={setUser} />} />
                <Route path='/search' element={<Search />} />

                {/* 4. Rutas Privadas: ProtectedRoute recibe el 'user' por prop para decidir si te deja pasar
                <Route element={<ProtectedRoute user={user} />}>
                    <Route path='/perfil/:id' element={<PerfilUsuario user={user} />} />
                    <Route path='/createPost' element={<PostPreview esEdit={false} user={user} />} />
                    <Route path='/editPost/:postId' element={<PostPreview esEdit={true} user={user} />} />
                </Route> */}

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    )
};

export default App;