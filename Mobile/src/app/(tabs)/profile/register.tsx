import { useState } from 'react';
<<<<<<< HEAD
import { Redirect, useRouter } from 'expo-router';
=======
import { useRouter,Redirect} from 'expo-router';
>>>>>>> 9b94056a77c9ea09a2c8c64e2f8190a322734670
import { useAuth } from '../../../context/AuthContext';
import { register as registerService } from '../../../services/api/auth.service';
import { RegisterBody, FormField } from '../../../types/types';
import { registerSchema, RegisterFormValues } from "../../../form/register.schema"
import AuthForm from "../../../components/AuthForm"

export default function RegisterScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [image, setImage] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
<<<<<<< HEAD
    const { loginContext, isAuthenticated  } = useAuth();
=======
    const {isAuthenticated,loginContext } = useAuth();
>>>>>>> 9b94056a77c9ea09a2c8c64e2f8190a322734670
    const [errors, setErrors] = useState<Partial<RegisterFormValues>>({});
    const router = useRouter();
     
    const handleRegisterPress = async () => {
        const result = registerSchema.safeParse({ name, email, password, image });
        if (!result.success) {
        const newErrors = result.error.issues.reduce(
            (acc, issue) => {
                const key = issue.path[0] as keyof RegisterFormValues;
                acc[key] ??= issue.message;
                return acc;
            },
            {} as Partial<RegisterFormValues>,
        );
        setErrors(newErrors);
        return;
        }
        try {
            setLoading(true);
            setErrorMessage('');
            const registerData: RegisterBody = { name, email, password, image };
            const response = await registerService(registerData);
            if (response.token) {
                await loginContext(response);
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
            label: 'Nombre',
            type: 'text',
            placeholder: 'Ingresa tu nombre',
            value: name,
            onChange: setName,
            required: true,
            error: errors.name,
        },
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
            id: 'image',
            label: 'Imagen',
            type: 'text',
            placeholder: 'Ingresa la URL de tu imagen',
            value: image,
            onChange: setImage,
            error: errors.image,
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
            title="Registrarse"
            fields={fields}
            onSubmit={handleRegisterPress}
            submitText="Registrarse"
            globalError={errorMessage}
            loading={loading}
            bottomLink={{
                text: 'Iniciar sesión',
                onClick: () => router.push('/profile/login'),
            }}
        />
    )
}
