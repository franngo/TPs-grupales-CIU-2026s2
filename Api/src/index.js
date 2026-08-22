import initSystem from '@unq-ui/mercadolibre-model-js/dist/InitSystem.js';
import express from "express";
import * as dto from "./dto/dtos.js";
import * as usuarioController from "./controller/usuario-controller.js";

const app = express();

app.use(express.json());

const mercadolibreService = initSystem();


/*
app.get(
    "/users/:id",
    usuarioController.getUsuario(mercadolibreService)
);
*/

app.listen(3000, () => {
  console.log("Servidor iniciado en http://localhost:3000");
});



