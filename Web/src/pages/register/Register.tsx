import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";
import type { Usuario, FormField } from "../../types/types.ts";
import type { RegisterFormValues } from "../../form/register.schema.ts";
import { registerSchema } from "../../form/register.schema.ts";
import { register, login } from '../../services/api/auth.service.ts';
import { getUser } from '../../services/api/user.service.ts';
import AuthForm from "../../components/auth-form/AuthForm.tsx";

interface RegisterProps {
    user: Usuario | null;
    setUser: (user: Usuario | null) => void;
}

const Register = ({ user, setUser }: RegisterProps) => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [image, setImage] = useState('');
    const [error, setError] = useState('');
    const [errors, setErrors] = useState<Partial<RegisterFormValues>>({});

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    const handleRegister = async (event: { preventDefault: () => void }) => {
        event.preventDefault();
        setError('');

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
            return setErrors(newErrors);
        }

        setErrors({});

        try {
            await register({
                name: name,
                email: email,
                password: password,
                image: image
            });

            try {
                const dataUser = {
                    email: email,
                    password: password
                }

                await login(dataUser);
                const loggedUser = await getUser();
                setUser(loggedUser);

                navigate("/");
                toast.success(`¡Hola, ${name}! Bienvenido a Mercado Libre.`);
            } catch(error) {
				//si el error es de conexión, por ejemplo, y no un error controlado dado por la API, no habrá error.response
				if (error.response) {
					const errorMessage = error.response.data.error;
					toast.error(errorMessage);
					return;
				}

				//default:
				toast.error("No se pudo loguear la cuenta");
                setError('No se pudo loguear la cuenta');
            }
        } catch(error) {
            //si el error es de conexión, por ejemplo, y no un error controlado dado por la API, no habrá error.response
            if (error.response) {
                const errorMessage = error.response.data.error;
                toast.error(errorMessage);
                return;
            }

            //default:
            toast.error("No se pudo crear la cuenta");
            setError('No se pudo crear la cuenta');
        }
    };

    const formFields: FormField[] = [
        {
            id: "name",
            label: "Nombre completo",
            type: "text",
            placeholder: "Ej. Juan Pérez",
            value: name,
            onChange: (e) => setName(e.target.value),
            error: errors.name,
            required: true
        },
        {
            id: "email",
            label: "Email",
            type: "email",
            placeholder: "Escriba su e-mail",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            error: errors.email,
            required: true
        },
        {
            id: "password",
            label: "Contraseña",
            type: "password",
            placeholder: "Escriba su contraseña",
            value: password,
            onChange: (e) => setPassword(e.target.value),
            error: errors.password,
            required: true
        },
        {
            id: "image",
            label: "Imagen de perfil",
            type: "text",
            placeholder: "https://image.com/juanperez.jpg",
            value: image,
            error: errors.image,
            onChange: (e) => setImage(e.target.value)
        },
    ];

    return (
        <AuthForm
            title="Creá tu cuenta"
            fields={formFields}
            onSubmit={handleRegister}
            submitText="Crear tu cuenta"
            globalError={error}
        />
    );
};

export default Register;