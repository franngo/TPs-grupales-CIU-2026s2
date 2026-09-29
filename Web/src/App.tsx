import type { Usuario } from './types/types';
import { Routes, Route, Navigate } from 'react-router';
import { useState } from 'react';
import {
    Login,
    Search,
    CategoriesById,
    ProductId,
    ProtectedRoute,
    EditProduct
} from './components';

const App = () => {
    const [user] = useState<Usuario | null>(null);

    return (
        <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/search' element={<Search user={user} />} />
            <Route path='/categories/:id' element={<CategoriesById user={user} />} />
            <Route path='/product/:id' element={<ProductId />} />

            <Route element={<ProtectedRoute user={user} />}>
                <Route path='/editProduct/:productId' element={<EditProduct user={user} />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
};

export default App;