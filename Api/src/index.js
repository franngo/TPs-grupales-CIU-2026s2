import initSystem from '@unq-ui/mercadolibre-model-js/dist/InitSystem.js';
import express from "express";


const app = express();

app.use(express.json());

const mercadolibreService = initSystem();

app.get("/users/:id", (req, res) => {
    
    // PENDIENTE Y URGENTE hay que verificar si el usuario esta logueado

    const user = mercadolibreService.getUser(req.params.id)
    const respuesta = userToDto(user)

     res.json(respuesta);
});




const userToDto = (user) => {
    return {
        id: user.id,
        username: user.name,
        email: user.email,
        image: user.image,
        /*purchaseHistory: user.purchaseHistory,
         likedProducts : user.likedProducts
        salesHistory : user.salesHistory  */   
        products : productosUsuario(user.products),
    };
};

const productToDto = (product) => {
    return {
        id: product.id,
        title: product.title,
        description: product.description,
        images: product.images,
        stock: product.stock,
        price: product.price
        /*
        shipping: product.shipping,
        characteristics: product.characteristics,
        category: product.category,
        questions: product.questions
        */
    };
};


const productosUsuario = (productos) => {
    return productos.map((producto) => productToDto(producto));
};

app.listen(3000, () => {
  console.log("Servidor iniciado en http://localhost:3000");
});



/*
type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  image: string;
  purchaseHistory: PurchaseHistory[];
  products: Product[];
  likedProducts: Product[];
  salesHistory: SaleHistory[];
};

type Product = {
  id: string;
  owner: User;
  title: string;
  description: string;
  images: string[];
  stock: number;
  price: number;
  shipping: Shipping;
  characteristics: Characteristic[];
  category: Category;
  questions: Question[];
};

*/



