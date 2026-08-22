import initSystem from '@unq-ui/mercadolibre-model-js/dist/InitSystem.js';
import express from "express";


const app = express();

app.use(express.json());

const mercadolibreService = initSystem();

app.get("/users/:id", (req, res) => {
    
    // PENDIENTE Y URGENTE hay que verificar si el usuario esta logueado

    const user = mercadolibreService.getUser(req.params.id)
    const respuesta = userToDto(user)
     // const jsonGenerico = {"prueba":"prueba"}
    // verificar no devolver datos sensibles
     res.json(respuesta);
});




const userToDto = (user) => {
    return {
        id: user.id,
        username: user.name,
        email: user.email,
      
    };
};

app.listen(3000, () => {
  console.log("Servidor iniciado en http://localhost:3000");
});







