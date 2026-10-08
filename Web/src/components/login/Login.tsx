import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { loginSchema } from '../../form/login.schema';
import type { LoginFormValues } from '../../form/login.schema';
import type { Usuario } from '../../services/typesData/types'; // Asegúrate de tener tu tipo de usuario
import './Login.css';
import { login } from '../../services/api/auth.service';
import { getUser } from '../../services/api/user.service';
import { toast } from 'react-toastify';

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
    
    /*REVISAR */

    if (!result.success) {
      // Transformamos el array de errores en un objeto limpio en una sola operación
      const newErrors = result.error.issues.reduce((acc, issue) => {
        const key = issue.path[0] as keyof LoginFormValues;
        
        // El operador ??= solo asigna el mensaje si ese campo aún no tiene un error guardado
        acc[key] ??= issue.message; 
        
        return acc;
      }, {} as Partial<LoginFormValues>);

      return setErrors(newErrors);
    }

    setErrors({});

    try {
     
    const response = await login(result.data)
    console.log("me loguie",response)
    
    const userLogueado = await getUser()
      // 3. Actualizamos el estado global en App.tsx
      setUser(userLogueado);
      
      // 4. Redirigimos al Home
      navigate('/');

    } catch (error) {
      console.error('Error al iniciar sesión:', error);
      toast.error('Credenciales inválidas, verificá tus datos.');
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