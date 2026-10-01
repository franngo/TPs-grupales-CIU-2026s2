import type { User } from '../../services/typesData/User'

type Props = {
  user: User | null
  setUser: (user: User | null) => void
}

const Home = ({ user, setUser }: Props) => {
  return <div>Hola soy la pagina home</div>
}

export default Home



