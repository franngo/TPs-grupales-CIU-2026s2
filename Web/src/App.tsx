import type { Usuario } from './types/types';
import { Routes, Route, Navigate } from 'react-router';
import { useState } from 'react';
import { Search, CategoriesById, ProductId, ProtectedRoute, EditProduct } from './components';

const App = () => {
    const [user] = useState<Usuario | null>(null);

    return (
        <>
            <Routes>
                <Route path='/search' element={<Search />} />
                <Route path='/categories/:id' element={<CategoriesById />} />
                <Route path='/product/:id' element={<ProductId />} />

                <Route element={<ProtectedRoute user={user} />}>
                    <Route path='/editProduct/:productId' element={<EditProduct user={user as Usuario} />} />
                </Route>

                {/* Implementar la página de 404. */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </>
    )
};

export default App;