import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { LoginFormValues } from "../../form/login.schema.ts";
import { loginSchema } from "../../form/login.schema.ts";
import type { Usuario } from "../../types/types.ts";
import "./Login.css";
import { toast } from "react-toastify";
import { login } from "../../services/api/auth.service.ts";
import { getUser } from "../../services/api/user.service.ts";

type Props = {
	user: Usuario | null;
	setUser: (user: Usuario | null) => void;
};

const Login = ({ user, setUser }: Props) => {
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

		/*REVISAR */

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
			const response = await login(result.data);
			
			const userLogueado = await getUser();
		
			setUser(userLogueado);

			navigate("/");

		} catch (error) {
			console.error("Error al iniciar sesión:", error);
			toast.error("Credenciales inválidas, verificá tus datos.");
		}
	};

	return (
		<div className="login-container">
			<h2>Login</h2>

			<form onSubmit={handleSubmit} className="login-form">
				<div className="form-group">
					<label>Email</label>
					<input
						type="email"
						placeholder="Escriba su e-mail"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					/>
					{errors.email && <span className="error-text">{errors.email}</span>}
				</div>

				<div className="form-group">
					<label>Password</label>
					<input
						type="password"
						placeholder="Escriba su contraseña"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					/>
					{errors.password && (
						<span className="error-text">{errors.password}</span>
					)}
				</div>

				<button type="submit" className="login-button">
					Iniciar sesión
				</button>
			</form>

			<span
				className="create-account-link"
				onClick={() => navigate("/register")}
				style={{ cursor: "pointer" }}
			>
				Crear una cuenta nueva
			</span>
		</div>
	);
};

export default Login;
