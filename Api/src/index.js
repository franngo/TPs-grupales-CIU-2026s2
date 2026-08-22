import initSystem from '@unq-ui/mercadolibre-model-js/dist/InitSystem.js';
import express from "express";
import 'dotenv/config'
import UserController from "./controllers/user-controller.js";
import AuthController from "./controllers/auth-controller.js";
import ProductsController from "./controllers/products-controller.js";
import CartController from "./controllers/cart-controller.js";
import PurchaseController from "./controllers/purchase-controller.js";
import SearchController from "./controllers/search-controller.js";
import CategoriesController from "./controllers/categories-controller.js";
import { userRouter } from "./routers/user-router.js";
import { authRouter } from "./routers/auth-router.js";
import { productsRouter } from "./routers/products-router.js";
import { cartRouter } from "./routers/cart-router.js";
import { purchaseRouter } from "./routers/purchase-router.js";
import { searchRouter } from "./routers/search-router.js";
import { categoriesRouter } from "./routers/categories-router.js";


const app = express();
const port = process.env.PORT || 3000;
const mercadolibreService = initSystem();

const userController = new UserController(mercadolibreService);
const authController = new AuthController(mercadolibreService);
const productsController = new ProductsController(mercadolibreService);
const cartController = new CartController(mercadolibreService);
const purchaseController = new PurchaseController(mercadolibreService);
const searchController = new SearchController(mercadolibreService);
const categoriesController = new CategoriesController(mercadolibreService);

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.use('/', userRouter(userController));
app.use('/', authRouter(authController));
app.use('/', productsRouter(productsController));
app.use('/', cartRouter(cartController));
app.use('/', purchaseRouter(purchaseController));
app.use('/', searchRouter(searchController));
app.use('/', categoriesRouter(categoriesController));


app.listen(port, () => {
  console.log(`Servidor iniciado en http://localhost:${port}`);
});