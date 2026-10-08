import type { Usuario } from './services/typesData/types';
import { Routes, Route } from 'react-router';
import { useState, useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Login, Search, CategoriesById, NoResults, ProductId, ProtectedRoute, EditProduct, UserById} from './components';
import Home from './components/home/HomePage';
import Navbar from './components/navbar/Navbar';
import { getToken } from './services/storage';
import { getUser } from './services/api/user.service';

const App = () => {
    const [user, setUser] = useState<Usuario | null>(null);
    const tokenUser = getToken()
    const [error,setError] = useState<string | null>(null);


    useEffect(() => {
        if (tokenUser) {
            getUser()
        .then((user) => {
            setUser(user)
        })
        .catch((e) => {
            setError(e)
        })
    }
  }, [])
   
    return (
        <>
        <Navbar user={user} setUser={setUser} /> 
            <Routes>
                <Route path="/login" element={<Login user={user} setUser={setUser} />} />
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