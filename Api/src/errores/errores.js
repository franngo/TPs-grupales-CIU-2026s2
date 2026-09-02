export const errorSimple = (res,codigo,mensaje) => {
    res.status(codigo).json({
      error : codigo,
      mensaje : mensaje
   })  
}

export const errorDetallado = (res, errorName, errorObjects) => {
   for (const errorObject of errorObjects) {
      if(errorName === errorObject.name) {
         res.status(errorObject.status).json(errorObject.json)
         break; //para que no siga revisando los otros
      }
   }
}

