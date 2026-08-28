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

export const characteristicToDto = (characteristic) => {
	return {
		name: characteristic.name,
		value: characteristic.value,
	};
};

export const productToDto = (product) => {
	return {
		id: product.id,
		title: product.title,
		description: product.description,
		images: product.images,
		stock: product.stock,
		price: product.price,
		shipping: toShippingDTO(product.shipping),
		characteristics: product.characteristics.map(characteristicToDto),
		category: toShippingDTO(product.category),
		questions: product.questions.map(questionToDto),
	};
};

export const saleHistoryToDto = (saleHistory) => {
	return {
		amount: saleHistory.amount,
		payment: paymentToDto(saleHistory.payment),
		date: saleHistory.date,
	};
};

export const purchaseHistoryToDto = (purchaseHistory) => {
	return {
		items: purchaseHistory.items.map(toItemDTO),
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

export const paymentToDto = (payment) => {
	return {
		cardNumber: payment.cardNumber,
		expirationDate: payment.expirationDate,
		cvv: payment.cvv,
		name: payment.name,
	};
};
