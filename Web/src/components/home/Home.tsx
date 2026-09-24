import { Usuario } from '../../types/types.ts';

const Home = ({ user }: Usuario | null) => {
    return <h1>{user ? `Hola ${user.nombre}` : 'Hola'}</h1>
}

export default Home;