import { useState } from "react";
import { Redirect, useRouter } from "expo-router";
import { useAuth } from "../../../context/AuthContext";
import { login as loginService } from "../../../services/api/auth.service";
import { FormField } from "../../../types/types";
import { loginSchema , LoginFormValues } from "../../../form/login.schema"
import AuthForm from "../../../components/AuthForm";

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [errors, setErrors] = useState<Partial<LoginFormValues>>({});
    const { isAuthenticated, loginContext } = useAuth();
    const router = useRouter();

    const handleLoginPress = async () => {
        try {
            setLoading(true);
            setErrorMessage('');
            const result = loginSchema.safeParse({ email, password }); 
            if (!result.success) {
            const newErrors = result.error.issues.reduce(
                (acc, issue) => {
                    const key = issue.path[0] as keyof LoginFormValues;
                    acc[key] ??= issue.message;
                    return acc;
                },
                {} as Partial<LoginFormValues>,
            );
            setErrors(newErrors);
            return;
            }
            setErrors({});
            const response = await loginService(result.data);
            if (response.token) {
                router.replace('/(tabs)');
                await loginContext(response);
            } else {
                setErrorMessage('No se obtuvo un token de autenticacion.');
            }
        } catch (error: any) {
            const backendMessage = 
                error.response?.data?.error || 
                error.response?.data?.message || 
                error.message || 
                'Ocurrió un error al iniciar sesión.';
                
            setErrorMessage(backendMessage);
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
            error: errors.email,
        },
        {
            id: 'password',
            label: 'Contraseña',
            type: 'password',
            placeholder: 'Ingresa tu contraseña',
            value: password,
            onChange: setPassword,
            required: true,
            error: errors.password,
        },
    ];

    if (isAuthenticated) {
      return <Redirect href="/(tabs)/profile" />;
    }

    return (
        <AuthForm
            title="Iniciar sesión"
            fields={fields}
            onSubmit={handleLoginPress}
            submitText="Iniciar sesión"
            globalError={errorMessage}
            loading={loading}
            bottomLink={{
                text: 'Registrarse',
                onClick: () => router.push('/profile/register'),
            }}
        />
    );
}