import { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import type { Usuario, SimpleUser, SimpleProduct, PaginatedResponse } from "../../types/types";
import { getUser, getUserById, getUserProducts } from '../../services/api/user.service';
import ProductGrid from '../product-grid/ProductGrid';

interface UserProfileProps {
  user: Usuario | null;
}

const UserProfile = ({user} : UserProfileProps) => {
    const { id } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const currentPage = Number(searchParams.get("page")) || 1;

    {/*Si llegamos a este componente y no hay path parameter id es porque accedimos a la vista del perfil propio y no a la de perfil ajeno.*/}
    {/*También chequeamos el caso borde de si se accedió mediante la otra url pero al perfil del propio usuario loggeado.*/}
    const esPerfilPropio = !id || id===user?.id;

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [profile, setProfile] = useState<Usuario | SimpleUser | null>(null);

// Estado paginado para los productos del usuario ajeno
  const [userProductsData, setUserProductsData] = useState<PaginatedResponse<SimpleProduct> | null>(null);

  // Pestañas para el perfil propio
  const [activeTab, setActiveTab] = useState<'liked' | 'sales' | 'purchases' | 'myProducts'>('liked');

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setIsLoading(true);

                if (esPerfilPropio) {
                    const perfilRecuperado = await getUser();
                    setProfile(perfilRecuperado);
                } else {
                // Si es perfil ajeno, traemos los datos básicos del usuario y su primera página de productos en paralelo
                const [userResponse, productsResponse] = await Promise.all([
                    getUserById(id!),
                    getUserProducts(id!, currentPage)
                ]);
                setProfile(userResponse);
                setUserProductsData(productsResponse);
                }               
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }

        fetchUser();
    }, [id, esPerfilPropio, currentPage]); //para cubrir el caso de que estoy en un perfil de usuario y le doy a "mi perfil" en el navbar, lo cual hace que id y esPerfilPropio cambien, por lo que deberíamos volver a ejecutar el efecto.

    // Manejadores de paginación para el perfil ajeno (inspirado en el Search de tu amigo)
  const handlePrevPage = () => {
    if (currentPage > 1) {
      setSearchParams({ page: (currentPage - 1).toString() });
    }
  };

  const handleNextPage = () => {
    if (userProductsData && currentPage < userProductsData.amountOfPages) {
      setSearchParams({ page: (currentPage + 1).toString() });
    }
  };

  if (isLoading) return <p>Cargando usuarios...</p>;
  if (error) return <p>Error: {error}</p>;

  return <h1>{profile.name}</h1>;
};

export default UserProfile;
