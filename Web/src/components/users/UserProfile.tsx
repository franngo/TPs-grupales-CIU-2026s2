import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Usuario } from "../../types/types";
import { getUser, getUserById } from '../../services/api/user.service';

const UserProfile = () => {
	return <h1>Está en construcción el perfil del usuario</h1>;
};

export default UserProfile;
