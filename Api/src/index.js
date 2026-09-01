import initSystem from "@unq-ui/mercadolibre-model-js/dist/InitSystem.js";
import express from "express";
import "dotenv/config";
import {
	AuthController,
	CartController,
	CategoriesController,
	ProductsController,
	PurchaseController,
	SearchController,
	UserController,
	TokenController,
} from "./controllers/index.js";
import {
	authRouter,
	cartRouter,
	categoriesRouter,
	productsRouter,
	purchaseRouter,
	searchRouter,
	userRouter,
} from "./routers/index.js";

const app = express();
const port = process.env.PORT;
const mercadolibreService = initSystem();

const tokenController = new TokenController(mercadolibreService);
const userController = new UserController(mercadolibreService,tokenController);
const authController = new AuthController(mercadolibreService,tokenController);
const productsController = new ProductsController(mercadolibreService);
const cartController = new CartController(mercadolibreService);
const purchaseController = new PurchaseController(mercadolibreService);
const searchController = new SearchController(mercadolibreService);
const categoriesController = new CategoriesController(mercadolibreService);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/", userRouter(userController,tokenController));
app.use("/", authRouter(authController));
app.use("/", productsRouter(productsController,tokenController));
app.use("/cart/", cartRouter(cartController, tokenController));
app.use("/", purchaseRouter(purchaseController,tokenController));
app.use("/", searchRouter(searchController));
app.use("/categories/", categoriesRouter(categoriesController));

app.listen(port, () => {
	console.log(`Servidor iniciado en http://localhost:${port}`);
});
