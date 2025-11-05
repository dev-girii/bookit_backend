import { Router } from 'express';
import { z } from 'zod';
import { validatePromoCode } from '../services/promoService';

const router = Router();

const promoValidationSchema = z.object({
  code: z.string().min(1),
  amount: z.number().positive(),
});

router.post('/validate', async (req, res) => {
  try {
    const validationResult = promoValidationSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Invalid validation data',
        details: validationResult.error.errors,
      });
    }
    
    const result = await validatePromoCode(
      validationResult.data.code,
      validationResult.data.amount
    );
    
    res.json(result);
  } catch (error) {
    console.error('Error validating promo code:', error);
    res.status(500).json({ error: 'Failed to validate promo code' });
  }
});

export default router;

