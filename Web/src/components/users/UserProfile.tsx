import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Usuario } from "../../types/types";
import { getUser, getUserById } from '../../services/api/user.service';

interface UserProfileProps {
  user: Usuario | null;
}

const UserProfile = ({user} : UserProfileProps) => {
    const { id } = useParams();

    {/*Si llegamos a este componente y no hay path parameter id es porque accedimos a la vista del perfil propio y no a la de perfil ajeno.*/}
    {/*También chequeamos el caso borde de si se accedió mediante la otra url pero al perfil del propio usuario loggeado.*/}
    const esPerfilPropio = !id || id===user.id;

    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [profile, setProfile] = useState<Usuario | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setIsLoading(true);

                const perfilRecuperado = esPerfilPropio ? getUser() : getUserById(id!);

                perfilRecuperado
                    .then((usuario : Usuario) => {setProfile(usuario)})
                    .catch((err) => setError(err.message));

                
                
            } catch (e) {
                setError(e);
            } finally {
                setIsLoading(false);
            }
        }

        //fetch
        //cuando se obtienen los datos, se hace uso del setter, setDatos, lo que va a causar que se re-renderize el componente
        //se setea cargando en false con setCargando
        fetchUser();
    }, [id, esPerfilPropio]); //para cubrir el caso de que estoy en un perfil de usuario y le doy a "mi perfil" en el navbar, lo cual hace que id y esPerfilPropio cambien, por lo que deberíamos volver a ejecutar el efecto.

  if (isLoading) return <p>Cargando usuarios...</p>;
  if (error) return <p>Error: {error}</p>;
  
  //renderizado principal cuando los datos estén listos.


	return <h1>Está en construcción el perfil del usuario</h1>;
};

export default UserProfile;
