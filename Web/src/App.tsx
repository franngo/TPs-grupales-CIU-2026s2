import { Routes, Route } from 'react-router'
import { getUser } from './services/api/user.service'
import { useEffect, useState } from 'react'
import type { User } from './services/typesData/User'
import Navbar from './componentes/Navbar'
import Home from './pages/home'

const userTemp = {id:"12",name:"Matias",email:"asdas@dsa.com",image: "dasdsad"}

const App = () => {
    const [user, setUser] = useState<User | null>(userTemp)
    const tokenUser = localStorage.getItem('token')
    const [error, setError] = useState(null)
 
    useEffect((() => {

      if(tokenUser){
        getUser()
        .then((user: User) => { setUser(user)})
        .catch((e) => {setError(e)})
      }}), [])
  return ( 
        <Routes>
              <Route path="/home" element={<Home />} />
                  <Route path="/newProduct" element={<NewProduct />} />
                  <Route path="/cart" element={<Cart />} />
                </Route>
                <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
  )
}

export default App