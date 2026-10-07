import { Routes, Route, BrowserRouter } from 'react-router'
import { getUser } from './services/api/user.service'
import { useEffect, useState } from 'react'
import type { User } from './services/typesData/types'
import Navbar from './componentes/Navbar'
import Home from './pages/home'

const userTemp = {id: "u_1"
    ,name: "Emily",
    email: "emily.johnson@gmail.com",
    image: "https://dummyjson.com/icon/emilys/128",}

const App = () => {
    const [user, setUser] = useState<User | null>(userTemp)
    const tokenUser = localStorage.getItem('token')
    const [error, setError] = useState(null)
    
    /*
    useEffect((() => {

      if(tokenUser){
        getUser()
        .then((user: User) => { setUser(user)})
        .catch((e) => {setError(e)})
      }}), [])

   */
  return (
    <BrowserRouter>
      <Navbar user={user} />    
        <Routes>
          <Route
            path="/"
            element={
              <Home user={user} setUser={setUser} />
            }
          />
        </Routes>
 
    </BrowserRouter>
  )
    
}

export default App