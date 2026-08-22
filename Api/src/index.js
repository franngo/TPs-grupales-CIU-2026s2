import initSystem from '@unq-ui/mercadolibre-model-js/dist/InitSystem.js';
import express from "express";


const app = express();

app.use(express.json());

const mercadolibreService = initSystem();

app.get("/users/:id", (req, res) => {
    
    
    const user = mercadolibreService.getUser(req.params.id)
    const respuesta = userToDto(user)

     res.json(respuesta);
});



const productosUsuario = (productos) => {
    return productos.map((producto) => productToDto(producto));
};

app.listen(3000, () => {
  console.log("Servidor iniciado en http://localhost:3000");
});

const categoryToDto = (category) => {
    return {
        id: category.id,
        name: category.name
    };
};

const characteristicToDto = (characteristic) => {
    return {
        name: characteristic.name,
        value: characteristic.value
    };
};

const shippingToDto = (shipping) => {
    return {
        price: shipping.price
    };
};

const productToDto = (product) => {
    return {
        id: product.id,
        title: product.title,
        description: product.description,
        images: product.images,
        stock: product.stock,
        price: product.price,
        shipping: shippingToDto(product.shipping),
        characteristics: product.characteristics.map(characteristicToDto),
        category: categoryToDto(product.category),
        questions: product.questions.map(questionToDto)
    };
};

const saleHistoryToDto = (saleHistory) => {
    return {
        amount: saleHistory.amount,
        payment: paymentToDto(saleHistory.payment),
        date: saleHistory.date
    };
};

const purchaseHistoryToDto = (purchaseHistory) => {
    return {
        items: purchaseHistory.items.map(itemToDto),
        payment: paymentToDto(purchaseHistory.payment),
        date: purchaseHistory.date
    };
};

const questionToDto = (question) => {
    return {
        id: question.id,
        text: question.text,
        response: question.response
    };
};

const userToDto = (user) => {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        image: user.image,
        purchaseHistory: user.purchaseHistory.map(purchaseHistoryToDto),
        products: user.products.map(productToDto),
        likedProducts: user.likedProducts.map(productToDto),
        salesHistory: user.salesHistory.map(saleHistoryToDto)
    };
};

const itemToDto = (item) => {
    return {
        amount: item.amount,
        product: productToDto(item.product)
    };
};

const cartToDto = (cart) => {
    return {
        items: cart.items.map(itemToDto)
    };
};

const paymentToDto = (payment) => {
    return {
        cardNumber: payment.cardNumber,
        expirationDate: payment.expirationDate,
        cvv: payment.cvv,
        name: payment.name
    };
};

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

type SaleHistory = {
  product: Product;
  amount: number;
  payment: Payment;
  date: Date;
  user: User;
};
type PurchaseHistory = {
  items: Item[];
  payment: Payment;
  date: Date;
};
type Question = {
  id: string;
  product: Product;
  user: User;
  text: string;
  response?: string;
};

type Item = {
    product: Product;
    amount: number;
    };
    type Cart = {
        user: User;
        items: Item[];
        };
        type Payment = {
            cardNumber: string;
            expirationDate: Date;
            cvv: string;
            name: string;
            };
            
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
*/



