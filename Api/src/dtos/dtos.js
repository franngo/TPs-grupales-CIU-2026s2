export const toCartDTO = (cart) => {
	return {
		user: toSimpleUserDTO(cart.user),
		items: cart.items.map(toItemDTO)
	}
};

export const toCategoryDTO = (category) => {
	return {
		id: category.id,
		name: category.name
	}
};

export const toSimpleProductDTO = (product) => {
	return {
		id: product.id,
		owner: toSimpleUserDTO(product.owner),
		title: product.title,
		description: product.description,
		images: product.images,
		category: toCategoryDTO(product.category),
		price: product.price,
		shipping: toShippingDTO(product.shipping),
		stock: product.stock,
		characteristics: product.characteristics
	}
};

export const toItemDTO = (item) => {
	return {
		product: toSimpleProductDTO(item.product),
		amount: item.amount
	}
};

export const toPaymentDTO = (payment) => {
	return {
		cardNumber: payment.cardNumber,
		name: payment.name
	}
};

export const toProductDTO = (product) => {
	return {
		id: product.id,
		owner: toSimpleUserDTO(product.owner),
		title: product.title,
		description: product.description,
		images: product.images,
		category: toCategoryDTO(product.category),
		price: product.price,
		shipping: toShippingDTO(product.shipping),
		stock: product.stock,
		characteristics: product.characteristics,
		questions: product.questions.map(toQuestionDTO)
	}
};

export const toPurchaseHistoryDTO = (purchaseHistory) => {
	return {
		items: purchaseHistory.items.map(toItemDTO),
		payment: toPaymentDTO(purchaseHistory.payment),
		date: purchaseHistory.date
	}
};

export const toQuestionDTO = (question) => {
	return {
		id: question.id,
		product: toSimpleProductDTO(question.product),
		user: toSimpleUserDTO(question.user),
		text: question.text,
		response: question.response ?? null
	}
};

export const toShippingDTO = (shipping) => {
	return {
		price: shipping.price
	}
};

export const toSaleHistoryDTO = (saleHistory) => {
	return {
		product: toSimpleProductDTO(saleHistory.product),
		amount: saleHistory.amount,
		payment: toPaymentDTO(saleHistory.payment),
		date: saleHistory.date,
		user: toSimpleUserDTO(saleHistory.user)
	}
};

export const toUserDTO = (user) => {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		image: user.image,
		purchaseHistory: user.purchaseHistory.map(toPurchaseHistoryDTO),
		products: user.products.map(toSimpleProductDTO),
		likedProducts: user.likedProducts.map(toSimpleProductDTO),
		salesHistory: user.salesHistory.map(toSaleHistoryDTO)
	}
};

export const toSimpleUserDTO = (user) => {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		image: user.image
	}
};

export const toProductPageDTO = (productPage) => {
	return {
		amountOfPages: productPage.amountOfPages,
		currentPage: productPage.currentPage,
		items: productPage.items.map(toSimpleProductDTO),
		amountOfElements: productPage.amountOfElements
	}
};
