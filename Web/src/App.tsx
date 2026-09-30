import { Routes, Route, BrowserRouter } from 'react-router'
import './App.css'


import { useState } from 'react'

import type { User } from './services/typesData/User'
import { Home,Navbar } from './componentes'


const App = () => {
    const [user, setUser] = useState<User | null>(() => {
    const userStorage = localStorage.getItem('user')

    return userStorage ? JSON.parse(userStorage) : null
  })

 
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