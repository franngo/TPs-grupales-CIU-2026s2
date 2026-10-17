import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Usuario } from "../../types/types.ts";
import { register } from '../../services/api/register.service.tsx';
import './Register.css';

interface RegisterProps {
    user: Usuario | null;
}

const Register = ( { user } : RegisterProps) => {
    const navigate = useNavigate();
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [image,setImage] = useState('');
    const [error,setError] = useState('');

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    const  handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('')
        try {
            await register({
                name: name,
                email: email,
                password: password,
                image: image
            })
            navigate('/')
        } catch (error) {
            console.error('Error al registrarse:', error);
            setError('No se pudo crear la cuenta')
        }        
    };
    
    return (
        <div className="register-container">
            <div className="register-card">
                <h1>Creá tu cuenta</h1>
                <form onSubmit={handleRegister}>
                    <div className="input-group">
                        <label> Nombre completo </label>
                        <input 
                            type="text"
                            placeholder="Ej. Juan Pérez"
                            value = {name}
                            onChange = {(event) => setName(event.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label> Email </label>
                        <input 
                            type="email"
                            placeholder="correo@example.com"
                            value={email}
                            onChange = {(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>
                    <div className="input-group">
                        <label> Contraseña </label>
                        <input 
                            type='password'
                            placeholder="••••••••"
                            value = {password}
                            onChange = {(event) => setPassword(event.target.value)}
                            required
                        /> 
                    </div>
                    <div className="input-group">
                        <label> Imagen de perfil </label>
                        <input 
                            type="text"
                            placeholder="https://image.com/juanperez.jpg"
                            value = {image}
                            onChange={(event) => setImage(event.target.value)}
                        /> 
                    </div>
                    {error && <p>{error}</p>}
            
                    <button type="submit" className="submit-btn">
                        Crear tu cuenta
                    </button>
                </form>
            </div>
        </div>
    )
}

export default Register;