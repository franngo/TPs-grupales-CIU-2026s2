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
	UserProfile,
} from "./components";
import Home from "./components/home/HomePage";
import Navbar from "./components/navbar/Navbar";
import { getUser } from "./services/api/user.service";
import { getToken } from "./services/storage";

const App = () => {
	const [user, setUser] = useState<Usuario | null>(null);
	const tokenUser = getToken();
	const [error, setError] = useState<string | null>(null);
  const [isLoadingSession, setIsLoadingSession] = useState(true); //para que no revise primero si sos apto para rutas protegidas ANTES de hacer getUser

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
      <div className="flex h-screen items-center justify-center">
        <p>Verificando sesión...</p>
      </div>
    );
  }

	return (
    <BrowserRouter>
		<>
			<Navbar user={user} setUser={setUser} />
			<Routes>
        <Route path="/" element={<Home loggedUser={user} />} />

				<Route path="/login" element={<Login user={user} setUser={setUser} />} />
        {/* /register */}

        <Route path="/users/:id" element={<UserProfile user={user} />} /> {/*¿Se podrá usar el mismo UserProfile para ambos casos o dos separados?*/}

        <Route path="/product/:id" element={<ProductId />} /> {/* como NO dueño del producto */}
        {/* /product/:id pero como dueño del producto */}
        {/* /newProduct */}

        {/* /cart */}

				<Route path="/search" element={<Search user={user} />} />

        <Route path="/categories" element={<Categories />} /> {/*De Franco*/}
				<Route path="/categories/:id" element={<CategoriesById user={user} />} />

        {/*Rutas protegidas*/}
        <Route element={<ProtectedRoute user={user} />}>
					<Route path="/editProduct/:productId" element={<EditProduct user={user} />} />

          <Route path="/purchase" element={<Purchase />} />{/*De Franco*/} {/*en el figma no sale "requiere un usuario", pero el método de la API sí requiere de autenticación*/}

          <Route path="/user" element={<UserProfile user={user} />} /> {/*¿Se podrá usar el mismo UserProfile para ambos casos o dos separados?*/}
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
};

export default App;
