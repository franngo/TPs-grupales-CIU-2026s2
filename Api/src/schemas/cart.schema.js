import { z } from 'zod';

export const updateCartSchema = z.object({
    productId: z.string(),
    amount: z.number().int().min(0)
});
