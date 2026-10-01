import initSystem from "@unq-ui/mercadolibre-model-js/dist/InitSystem.js";
import cors from 'cors'
import express from "express";
import cors  from "cors";
import { validateEnv } from "./middlewares/validate.schema.js";
import { envSchema } from "./schemas/env.schema.js";
import {
	AuthController,
	CartController,
	CategoriesController,
	ProductsController,
	PurchaseController,
	SearchController,
	UserController,
	TokenController
} from "./controllers/index.js";
import {
	authRouter,
	cartRouter,
	categoriesRouter,
	productsRouter,
	purchaseRouter,
	searchRouter,
	userRouter
} from "./routers/index.js";

validateEnv(envSchema);

const port = process.env.PORT;
const app = express();

const mercadolibreService = initSystem();

const tokenController = new TokenController(mercadolibreService);
const authController = new AuthController(mercadolibreService, tokenController);
const userController = new UserController(mercadolibreService);
const productsController = new ProductsController(mercadolibreService);
const cartController = new CartController(mercadolibreService);
const purchaseController = new PurchaseController(mercadolibreService);
const searchController = new SearchController(mercadolibreService);
const categoriesController = new CategoriesController(mercadolibreService);

app.use(cors({ origin: '*', exposedHeaders: ['Authorization'] }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/users/", userRouter(userController, tokenController));
app.use("/", authRouter(authController));
app.use("/products", productsRouter(productsController, tokenController));
app.use("/cart/", cartRouter(cartController, tokenController));
app.use("/purchase/", purchaseRouter(purchaseController, tokenController));
app.use("/search", searchRouter(searchController));
app.use("/categories/", categoriesRouter(categoriesController));

app.listen(port, () => {
	console.log(`Servidor iniciado en http://localhost:${port}`);
});