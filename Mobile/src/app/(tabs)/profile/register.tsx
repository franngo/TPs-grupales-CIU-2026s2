import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useAuth } from '../../../context/AuthContext';
import { register as registerService } from '../../../services/api/auth.service';
import { RegisterBody, FormField } from '../../../types/types';
import AuthForm from "../../../components/AuthForm"

export default function RegisterScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [image, setImage] = useState('');
    const [password, setPassword] = useState('');
    
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const { loginContext } = useAuth();
    const router = useRouter();

    const handleRegisterPress = async () => {
        if (!name || !email || !password) {
            setErrorMessage('Por favor completa todos los campos obligatorios.');
            return;
        }
        try {
            setLoading(true);
            setErrorMessage('');
            const registerData: RegisterBody = { name, email, password, image };
            const response = await registerService(registerData);
            if (response.token) {
                await loginContext(response.token);
                router.replace('/(tabs)');
            } else {
                setErrorMessage('No se obtuvo un token o ID valido tras el registro.');
            }
        } catch (error: any) {
            setErrorMessage(error.message || 'Ocurrio un error al registrarse.');
        } finally {
            setLoading(false);
        }
    };

    const fields: FormField[] = [
        {
            id: 'name',
            label: 'Name',
            type: 'text',
            placeholder: 'Ingresa tu nombre',
            value: name,
            onChange: setName,
            required: true,
        },
        {
            id: 'email',
            label: 'Email',
            type: 'email',
            placeholder: 'Ingresa tu email',
            value: email,
            onChange: setEmail,
            required: true,
        },
        {
            id: 'image',
            label: 'Image',
            type: 'text',
            placeholder: 'Ingresa la URL de tu imagen',
            value: image,
            onChange: setImage,
        },
        {
            id: 'password',
            label: 'Password',
            type: 'password',
            placeholder: 'Ingresa tu contraseña',
            value: password,
            onChange: setPassword,
            required: true,
        },
    ];

    return (
        <AuthForm
            title="Register"
            fields={fields}
            onSubmit={handleRegisterPress}
            submitText="Register"
            globalError={errorMessage}
            loading={loading}
            bottomLink={{
                text: 'Login',
                onClick: () => router.push('/profile/login'),
            }}
        />
    )
}
