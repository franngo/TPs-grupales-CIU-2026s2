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

    

	return <h1>Está en construcción el perfil del usuario</h1>;
};

export default UserProfile;
