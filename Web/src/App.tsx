import { Routes, Route, Navigate } from 'react-router';
import Register from './components/register/Register'
import './App.css'

const App = () => {
    return (
        <>
          {/*
          / investigar esta parte
            <ToastContainer
                position="top-right"
                autoClose={2000}
                closeOnClick={true}
                pauseOnHover={false}
            />*/}

            <Routes>

                {/* Rutas no protegidas */}
                <Route element={<Navbar />}>

                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                </Route>

                {/* Rutas protegidas */}
                <Route element={<RutaProtegida />}>

                    {/* Agregar rutas protegidas */}
                    <Route path="/home" element={<Home />} />
                    <Route path="/newProduct" element={<NewProduct />} />
                     <Route path="/cart" element={<Cart />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </>
    );
};
  

export default App