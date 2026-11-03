import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import type { Usuario } from "./types/types";
import "react-toastify/dist/ReactToastify.css";
import {
    Home,
    Login,
    Register,
    Search,
    Categories,
    CategoriesById,
    ProductId,
    UserProfile,
    EditProduct,
    NewProduct,
    Purchase,
    Cart,
} from "./pages"
import {
    Navbar,
    Loading,
    ProtectedRoute,
    NoResults
} from "./components"
import { getUser } from "./services/api/user.service";
import { getToken } from "./services/storage";

const App = () => {
	const tokenUser = getToken();
    const [user, setUser] = useState<Usuario | null>(null);
	const [error, setError] = useState<string | null>(null);
    const [isLoadingSession, setIsLoadingSession] = useState(!!tokenUser);

    useEffect(() => {
        if (tokenUser) {
            getUser()
                .then((user) => {
                    setUser(user);
                })
                .catch((e) => {
                    setError(e);
                })
                .finally(() => {
                    setIsLoadingSession(false);
                });
        }
    }, [tokenUser]);

  if (isLoadingSession) {
    return (
      <Loading/> 
    );
  }

	return (
		 <BrowserRouter>
        <>
            <Navbar user={user} setUser={setUser} />
            
            <Routes>
                <Route path="/" element={<Home loggedUser={user} setUser={setUser} />} />
                <Route path="/login" element={<Login user={user} setUser={setUser} />} />
                <Route path="/register" element={<Register user={user} setUser={setUser} />} />
                <Route path="/search" element={<Search user={user} setUser={setUser} />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/categories/:id" element={<CategoriesById user={user} setUser={setUser} />} />
                <Route path="/product/:id" element={<ProductId user={user} setUser={setUser} />} />
                <Route path="/users/:id" element={<UserProfile user={user} setUser={setUser} />} />

                <Route element={<ProtectedRoute user={user} />}>
                    <Route path="/editProduct/:productId" element={<EditProduct user={user} />} />
                    <Route path="/newProduct" element={<NewProduct />} />
                    <Route path="/purchase" element={<Purchase  setUser={setUser}/>} />
                    <Route path="/user" element={<UserProfile user={user} setUser={setUser} />} />
					<Route path="/cart" element={<Cart />} />
                </Route>               
            <Route path="*" element={<NoResults />} />
            </Routes>

            <ToastContainer
                position="bottom-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                pauseOnHover
                theme="light"
            />
        </>
	</BrowserRouter>
    );
}
export default App;
