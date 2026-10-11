import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
{/* import type { Usuario } from "./services/typesData/types"; */}
import type { Usuario } from "./types/types";
import "react-toastify/dist/ReactToastify.css";
import {
    Categories,
	CategoriesById,
	EditProduct,
	Login,
	NoResults,
	ProductId,
	ProtectedRoute,
    Purchase,
	Search,
	Register,
	Cart,
	NewProduct,
	UserProfile
} from "./components";
import Home from "./components/home/HomePage";
import Navbar from "./components/navbar/Navbar";
import { getUser } from "./services/api/user.service";
import { getToken } from "./services/storage";
import Loading from "./components/loading/Loading";

const App = () => {
	const [user, setUser] = useState<Usuario | null>(null);
	const tokenUser = getToken();
	const [error, setError] = useState<string | null>(null);
    const [isLoadingSession, setIsLoadingSession] = useState(true); 
	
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
		} else {
      setIsLoadingSession(false);
    }
	}, []);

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
                <Route path="/" element={<Home loggedUser={user} />} />
                <Route path="/login" element={<Login user={user} setUser={setUser} />} />
                <Route path="/register" element={<Register />} />
                <Route path="/search" element={<Search user={user} />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/categories/:id" element={<CategoriesById user={user} />} />
                {/*<Route path="/product/:id" element={<ProductId user={user}/>} />*/}
                <Route path="/users/:id" element={<UserProfile user={user} />} />
                

                <Route element={<ProtectedRoute user={user} />}>
                    <Route path="/editProduct/:productId" element={<EditProduct user={user} />} />
                    <Route path="/newProduct" element={<NewProduct />} />
                    <Route path="/purchase" element={<Purchase />} />
                    <Route path="/user" element={<UserProfile user={user} />} />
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
