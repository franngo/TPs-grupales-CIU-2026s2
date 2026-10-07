import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { loginSchema } from '../../form/login.schema';
import type { LoginFormValues } from '../../form/login.schema';
import type { Usuario } from '../../services/typesData/types'; // Asegúrate de tener tu tipo de usuario
import './Login.css';
import { login } from '../../services/api/auth.service';


type Props = {
  user: Usuario | null;
  setUser: (user: Usuario | null) => void; // <--- Recibimos la función por props
}

const Login = ({ user, setUser }: Props) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Partial<LoginFormValues>>({});

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = loginSchema.safeParse({ email, password });

    if (!result.success) {
      const formattedErrors = result.error.flatten().fieldErrors;
      setErrors({
        email: formattedErrors.email?.[0],
        password: formattedErrors.password?.[0],
      });
      return;
    }

    setErrors({});

    try {
     
    const response = await login(result.data)
    const { token, user: loggedUser } = response;

      // 2. Guardamos el nuevo token en el almacenamiento local
      localStorage.setItem('auth-token-ml', token);
      
      // Opcional: guardar el usuario también para persistirlo al recargar
      localStorage.setItem('user', JSON.stringify(loggedUser));

      // 3. Actualizamos el estado global en App.tsx
      setUser(loggedUser);

      // 4. Redirigimos al Home
      navigate('/');

    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      alert('Credenciales inválidas o error en el servidor');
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
            placeholder="Placeholder..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Placeholder..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <span className="error-text">{errors.password}</span>}
        </div>

        <button type="submit" className="login-button">
          Login
        </button>
      </form>

      <span 
        className="create-account-link" 
        onClick={() => navigate('/register')}
        style={{ cursor: 'pointer' }}
      >
        Create new Account
      </span>
    </div>
  );
};

export default Login;