import { useState } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "../../../context/AuthContext";
import { login as loginService } from "../../../services/api/auth.service";
import { LoginBody, FormField } from "../../../types/types";
import AuthForm from "../../../components/AuthForm";

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const { loginContext  } = useAuth();
    const router = useRouter();

    const handleLoginPress = async () => {
        if (!email || !password) {
            setErrorMessage('Por favor completa todos los campos.');
            return;
        }
        try {
            setLoading(true);
            setErrorMessage('');
            const credentials: LoginBody = { email, password };
            const response = await loginService(credentials);
            if (response.token) {
                router.replace('/(tabs)');
                await loginContext(response.token);
            } else {
                setErrorMessage('No se obtuvo un token de autenticacion.');
            }
        } catch (error: any) {
            setErrorMessage(
                error.message
            );
        } finally {
            setLoading(false);
        }
    };
    const fields: FormField[] = [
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
            title="Login"
            fields={fields}
            onSubmit={handleLoginPress}
            submitText="Login"
            globalError={errorMessage}
            loading={loading}
            bottomLink={{
                text: 'Register',
                onClick: () => router.push('/profile/register'),
            }}
        />
    );
}