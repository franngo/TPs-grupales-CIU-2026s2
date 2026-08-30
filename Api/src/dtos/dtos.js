export const toCartDTO = (cart) => {
	return {
		user: cart.toSimpleUserDTO(cart.user),
		items: cart.items.map(toItemDTO),
	};
};

export const toCategoryDTO = (category) => {
	return {
		id: category.id,
		name: category.name
	}
}

export const toProductPageDTO = (productPage) => {
	return {
		amountOfPages: productPage.amountOfPages,
		currentPage: productPage.currentPage,
		items: productPage.items.map(toSimpleProductDTO),
		amountOfElements: productPage.amountOfElements
	}
}

export const toSimpleProductDTO = (product) => {
	return {
		id: product.id,
		owner: toSimpleUserDTO(product.owner),
		title: product.title,
		description: product.description,
		images: product.images,
		category: toCategoryDTO(product.category),
		price: product.price,
		shipping: toShippingDTO(product.shipping)
	}
}

export const toSimpleUserDTO = (user) => {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		image: user.image
	}
}

export const toShippingDTO = (shipping) => {
	return {
		price: shipping.price
	}
}

export const toCartDTO = (cart) => {
	return {
		user: toSimpleUserDTO(cart.user),
		items: cart.items.map(toItemDTO)
	}
}

export const toItemDTO = (item) => {
	return {
		product: toSimpleProductDTO(item.product),
		amount: item.amount
	}
}

// ########################################################################################################### //

export const toCharacteristicDTO = (characteristic) => {
	return {
		name: characteristic.name,
		value: characteristic.value,
	};
};
export const toItemDTO = (item) => {
	return {
		product: toSimpleProductDTO(item.product),
		amount: item.amount,
	};
};

export const toPaymentDTO = (payment) => {
	return {
		cardNumber: payment.cardNumber,
		name: payment.name,
	};
};

export const productosUsuario = (productos) => {
	return productos.map((producto) => toProductDTO(producto));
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
		questions: product.questions.map(toQuestionDTO),
		//stock: product.stock,
		//characteristics: product.characteristics.map(toCharacteristicDTO),
	};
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
	};
};

export const toPurchaseHistoryDTO = (purchaseHistory) => {
	return {
		items: purchaseHistory.items.map(toItemDTO),
		payment: toPaymentDTO(purchaseHistory.payment),
		date: purchaseHistory.date,
	};
};

// OJO: ¡el campo "response" de las Questions es opcional!
export const toQuestionDTO = (question) => {
	return {
		id: question.id,
		product: toSimpleProductDTO(question.product),
		user: toSimpleUserDTO(question.user),
		text: question.text,
		response: question.response ?? null,
	};
};

export const toShippingDTO = (shipping) => {
	return {
		price: shipping.price,
	};
};

export const toSaleHistoryDTO = (saleHistory) => {
	return {
		product: toSimpleProductDTO(saleHistory.product),
		amount: saleHistory.amount,
		payment: toPaymentDTO(saleHistory.payment),
		date: saleHistory.date,
		user: toSimpleUserDTO(saleHistory.user),
	};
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
		salesHistory: user.salesHistory.map(toSaleHistoryDTO),
	};
};

export const toSimpleUserDTO = (user) => {
	return {
		id: user.id,
		name: user.name,
		email: user.email,
		image: user.image,
	};
};

export const errorToDto = (numeroError, message) => {
	return {
		error: numeroError,
		message: message,
	};
};

export const toProductPageDTO = (productPage) => {
	return {
		amountOfPages: productPage.amountOfPages,
		currentPage: productPage.currentPage,
		items: productPage.items.map(toSimpleProductDTO),
		amountOfElements: productPage.amountOfElements,
	};
};