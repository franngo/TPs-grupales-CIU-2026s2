import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Usuario, FormField } from "../../types/types.ts";
import { toast } from "react-toastify";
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

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    const handleRegister = async (event: { preventDefault: () => void }) => {
        event.preventDefault();
        setError('');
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
            } catch {
                toast.error("Error al loguearse");
                setError('No se pudo loguear la cuenta');
            }
        } catch {
            toast.error("Error al registrarse");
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
            required: true,
        },
        {
            id: "email",
            label: "Email",
            type: "email",
            placeholder: "correo@example.com",
            value: email,
            onChange: (e) => setEmail(e.target.value),
            required: true,
        },
        {
            id: "password",
            label: "Contraseña",
            type: "password",
            placeholder: "••••••••",
            value: password,
            onChange: (e) => setPassword(e.target.value),
            required: true,
        },
        {
            id: "image",
            label: "Imagen de perfil",
            type: "text",
            placeholder: "https://image.com/juanperez.jpg",
            value: image,
            onChange: (e) => setImage(e.target.value),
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