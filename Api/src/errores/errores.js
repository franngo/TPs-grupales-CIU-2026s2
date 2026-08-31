export const errorSimple = (codigo,mensaje) => {
   return {
      error : codigo,
      mensaje : mensaje
   }
}

export const errorDetallado = (res, errorName, errorObjects) => {
   for (const errorObject of errorObjects) {
      if(errorName === errorObject.name) {
         res.status(errorObject.status).json(errorObject.json)
         break; //para que no siga revisando los otros
      }
   }
}

/*
		catch(error) {
			const errorName = error.name;

			// Error de usuario no encontrado
			if (errorName === "UserException") {
				res.status(404).json({ error: `No existe el usuario de id ${userId}` });
			}

			// Error de producto no encontrado
			if (errorName === "ProductException") {
				res.status(404).json({ error: `No existe el producto de id ${prodId}` });
			}

			// Error derivado de que el usuario que realiza la pregunta es el dueño del producto (se pregunta a sí mismo)
			if (errorName === "QuestionException") {
				res.status(403).json({ error: `El usuario de id ${userId} es dueño del producto de id ${prodId}, por lo que no puede realizar preguntas sobre este.` });
			}
		}
*/         