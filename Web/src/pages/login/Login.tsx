import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import type { LoginFormValues } from "../../form/login.schema.ts";
import type { Usuario, FormField } from "../../types/types.ts";
import { loginSchema } from "../../form/login.schema.ts";
import { login } from "../../services/api/auth.service.ts";
import { getUser } from "../../services/api/user.service.ts";
import AuthForm from "../../components/auth-form/AuthForm.tsx";

type LoginProps = {
	user: Usuario | null;
	setUser: (user: Usuario | null) => void;
};

const Login = ({ user, setUser }: LoginProps) => {
	const navigate = useNavigate();

	useEffect(() => {
		if (user) {
			navigate("/");
		}
	}, [user, navigate]);

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [errors, setErrors] = useState<Partial<LoginFormValues>>({});

	const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
		e.preventDefault();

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
			return setErrors(newErrors);
		}

		setErrors({});

		try {
			await login(result.data);
			const userLogueado = await getUser();
			setUser(userLogueado);
			navigate("/");
		} catch (error) {
            //si el error es de conexión, por ejemplo, y no un error controlado dado por la API, no habrá error.response
            if (error.response) {
                const errorMessage = error.response.data.error;
                toast.error(errorMessage);
                return;
            }

            //default:
            toast.error("Credenciales inválidas, verificá tus datos.");
		}
	};

	const formFields: FormField[] = [
		{
			id: "email",
			label: "Email",
			type: "email",
			placeholder: "Escriba su e-mail",
			value: email,
			onChange: (e) => setEmail(e.target.value),
			error: errors.email,
		},
		{
			id: "password",
			label: "Contraseña",
			type: "password",
			placeholder: "Escriba su contraseña",
			value: password,
			onChange: (e) => setPassword(e.target.value),
			error: errors.password,
		},
	];

	return (
		<AuthForm
			title="Iniciar sesión"
			fields={formFields}
			onSubmit={handleSubmit}
			submitText="Ingresar"
			bottomLink={{
				text: "Creá tu cuenta",
				onClick: () => navigate("/register"),
			}}
		/>
	);
};

export default Login;
