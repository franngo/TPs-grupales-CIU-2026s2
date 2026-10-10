import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Usuario, SimpleUser, SimpleProduct } from "../../types/types";
import { getUser, getUserById } from '../../services/api/user.service';
import ProductGrid from '../product-grid/ProductGrid';

interface UserProfileProps {
  user: Usuario | null;
}

const UserProfile = ({user} : UserProfileProps) => {
    const { id } = useParams();

    {/*Si llegamos a este componente y no hay path parameter id es porque accedimos a la vista del perfil propio y no a la de perfil ajeno.*/}
    {/*También chequeamos el caso borde de si se accedió mediante la otra url pero al perfil del propio usuario loggeado.*/}
    const esPerfilPropio = !id || id===user?.id;

    console.log("🔍 DEBUG USER PROFILE:", { 
    idEnLaURL: id, 
    miUserId: user?.id, 
    esPerfilPropio 
    });

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [profile, setProfile] = useState<Usuario | SimpleUser | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setIsLoading(true);

                const perfilRecuperado = await (esPerfilPropio ? getUser() : getUserById(id!));

                setProfile(perfilRecuperado);                
            } catch (err) {
                setError(err.message);
            } finally {
                setIsLoading(false);
            }
        }

        fetchUser();
    }, [id, esPerfilPropio]); //para cubrir el caso de que estoy en un perfil de usuario y le doy a "mi perfil" en el navbar, lo cual hace que id y esPerfilPropio cambien, por lo que deberíamos volver a ejecutar el efecto.

  if (isLoading) return <p>Cargando usuarios...</p>;
  if (error) return <p>Error: {error}</p>;

  return <h1>{profile.name}</h1>;
};

export default UserProfile;
