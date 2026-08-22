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

const productosUsuario = (productos) => {
    return productos.map((producto) => productToDto(producto));
};
