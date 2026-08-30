import * as yup from 'yup';

export const updateCartSchema = yup.object({
  productId: yup.string().required(),
  amount: yup.number().integer().min(0).required()
});