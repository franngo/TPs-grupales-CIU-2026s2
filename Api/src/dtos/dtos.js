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
		name: payment.name,
	};
};

//mmm... ¿Usamos o no usamos estas subtareas?
export const productosUsuario = (productos) => {
	return productos.map((producto) => productToDto(producto));
};

//Usamos para la funcionalidad de devolver un cierto producto
export const productToDto = (product) => {
	return {
		id: product.id,
		owner: userToSimpleDto(product.owner),
		title: product.title,
		description: product.description,
		images: product.images,
		category: categoryToDto(product.category),
		price: product.price,
		shipping: shippingToDto(product.shipping),
		questions: product.questions.map(questionToDto),
		//stock: product.stock,
		//characteristics: product.characteristics.map(characteristicToDto),
	};
};

//Usamos este cuando tenemos que devolver otra cosa que dentro tiene productos. Los mapeamos todos con este.
export const productToSimpleDto = (product) => {
	return {
		id: product.id,
		owner: userToSimpleDto(product.owner),
		title: product.title,
		description: product.description,
		images: product.images,
		category: categoryToDto(product.category),
		price: product.price,
		shipping: shippingToDto(product.shipping),
	};
};

export const purchaseHistoryToDto = (purchaseHistory) => {
	return {
		items: purchaseHistory.items.map(itemToDto),
		payment: paymentToDto(purchaseHistory.payment),
		date: purchaseHistory.date,
	};
};

//OJO: ¡El campo "response" de las Questions es opcional! Hay que atajarse
export const questionToDto = (question) => {
	return {
		id: question.id,
		product: productToSimpleDto(question.product),
		user: userToSimpleDto(question.user),
		text: question.text,
		response: question.response ?? null,
	};
};

//se devuelve igual que como está el objeto pasado, ¿no? ¿Entonces no es medio inútil?
export const shippingToDto = (shipping) => {
	return {
		price: shipping.price,
	};
};

export const saleHistoryToDto = (saleHistory) => {
	return {
		product: productToSimpleDto(saleHistory.product),
		amount: saleHistory.amount,
		payment: paymentToDto(saleHistory.payment),
		date: saleHistory.date,
		user: userToSimpleDto(saleHistory.user),
	};
};

//Usamos para la funcionalidad de devolver un cierto usuario
export const userToDto = (user) => {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		image: user.image,
		purchaseHistory: user.purchaseHistory.map(purchaseHistoryToDto),
		products: user.products.map(productToSimpleDto),
		likedProducts: user.likedProducts.map(productToSimpleDto),
		salesHistory: user.salesHistory.map(saleHistoryToDto),
	};
};

//Usamos este cuando tenemos que devolver otra cosa que dentro tiene un usuario. Lo mapeamos con este.
export const userToSimpleDto = (user) => {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		image: user.image,
	};
};

