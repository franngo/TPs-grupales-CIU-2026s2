import { Routes, Route, BrowserRouter } from 'react-router'
import { getUser } from './services/api/user.service'
import { useEffect, useState } from 'react'
import type { Usuario } from './services/typesData/types'
import Navbar from './componentes/Navbar'
import Home from './componentes/home/HomePage'


const App = () => {
    const [user, setUser] = useState<Usuario | null>(null)
  
  const tokenUser = localStorage.getItem('token')
  const [error, setError] = useState(null)

  useEffect(() => {
    if (tokenUser) {
      getUser()
        .then((user) => {
          setUser(user)
        })
        .catch((e) => {
          setError(e)
        })
    }
  }, [])
    
    

  return (
    <BrowserRouter>
      <Navbar user={user} />    
        <Routes>
           <Route path="/" element={<Home loggedUser={user} setLoggedUser={setUser} />} />
        </Routes>
 
    </BrowserRouter>
  )
    
}

export default App