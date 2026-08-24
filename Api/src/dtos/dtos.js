export const cartToDto = (cart) => {
	return {
		user: cart.userToSimpleDto(cart.user),
		items: cart.items.map(itemToDto),
	};
};

//se devuelve igual que como está el objeto pasado, ¿no? ¿Entonces no es medio inútil?
export const categoryToDto = (category) => {
	return {
		id: category.id,
		name: category.name,
	};
};

//se devuelve igual que como está el objeto pasado, ¿no? ¿Entonces no es medio inútil?
export const characteristicToDto = (characteristic) => {
	return {
		name: characteristic.name,
		value: characteristic.value,
	};
};

export const itemToDto = (item) => {
	return {
		product: productToSimpleDto(item.product),
		amount: item.amount,
	};
};

export const paymentToDto = (payment) => {
	return {
		cardNumber: payment.cardNumber,
		expirationDate: payment.expirationDate,
		cvv: payment.cvv,
		name: payment.name,
	};
};

//mmm...
export const productosUsuario = (productos) => {
	return productos.map((producto) => productToDto(producto));
};

export const productToDto = (product) => {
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
		questions: product.questions.map(questionToDto),
	};
};

export const productToSimpleDto = (product) => {
	return {
	};
};

export const purchaseHistoryToDto = (purchaseHistory) => {
	return {
		items: purchaseHistory.items.map(itemToDto),
		payment: paymentToDto(purchaseHistory.payment),
		date: purchaseHistory.date,
	};
};

export const questionToDto = (question) => {
	return {
		id: question.id,
		text: question.text,
		response: question.response,
	};
};

export const shippingToDto = (shipping) => {
	return {
		price: shipping.price,
	};
};

export const saleHistoryToDto = (saleHistory) => {
	return {
		amount: saleHistory.amount,
		payment: paymentToDto(saleHistory.payment),
		date: saleHistory.date,
	};
};

export const userToDto = (user) => {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		image: user.image,
		purchaseHistory: user.purchaseHistory.map(purchaseHistoryToDto),
		products: user.products.map(productToDto),
		likedProducts: user.likedProducts.map(productToDto),
		salesHistory: user.salesHistory.map(saleHistoryToDto),
	};
};

