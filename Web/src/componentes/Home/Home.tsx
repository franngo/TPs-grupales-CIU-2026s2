
import type { User } from '../../services/typesData/User'

type HomeProps = {
  user: User | null
  setUser: (user: User | null) => void
}

const Home = ({ user, setUser }: HomeProps) => {
  return <div>Hola soy la pagina home</div>
}

export default Home



