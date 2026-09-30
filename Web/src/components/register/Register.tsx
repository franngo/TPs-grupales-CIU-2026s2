import { useState } from 'react';
import { register } from '../../services/api/register.service';
import { useNavigate } from 'react-router';

const native = useNavigate();

const Register = () => {
    
    const [name,setName] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [image,setImage] = useState('');
    const [error,setError] = useState(''); // se puede devolver el mismo error que la api?

    const  handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError('') //
        try {
            const response = await register({
                name: name,
                email: email,
                password: password,
                image: image
            })

            console.log('Registro exitoso:', response.data); // para probar si se registro 
            
            native('/login') // redireccionar a login?

        } catch (error) {
            console.error('Error al registrarse:', error);
            setError('No se pudo crear la cuenta')
        }        
    };
    
    return (
        <div className="register">
            <h1>Register</h1>
            <form onSubmit={handleRegister}>
                <label> Name </label>
                <input 
                    value = {name}
                    onChange = {(event) => setName(event.target.value)}
                />

                <label> Email </label>
                <input 
                    value = {email}
                    onChange = {(event) => setEmail(event.target.value)}
                />

                <label> Password </label>
                <input 
                    type='password'
                    value = {password}
                    onChange = {(event) => setPassword(event.target.value)}
                /> 

                <label> Image </label>
                <input 
                    value = {image}
                    onChange={(event) => setImage(event.target.value)}
                /> 

                {error && <p>{error}</p>}
                
                <button type='submit'>
                    Create account
                </button>
            </form>
        </div>
    )
}

export default Register;