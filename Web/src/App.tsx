import { Routes, Route } from 'react-router';
import './App.css'
import { Navbar, Home } from './componentes';
/*import { useState } from 'react';*/

const App = () => {

    /*
    const {user,setUser} = useState()
      todo componente que requiera al usuario debera pasarse con user
    */
    return (
        <>
          {/*
          / investigar esta parte
            <ToastContainer
                position="top-right"
                autoClose={2000}
                closeOnClick={true}
                pauseOnHover={false}
            />*/}          
           <Routes>

                <Route element={<Navbar user= "Matias" />}>
                    {/* Agregar rutas protegidas */}
                    <Route path="/" element={<Home />} />

                </Route>
            </Routes>
        </>     
    );
};
  

export default App