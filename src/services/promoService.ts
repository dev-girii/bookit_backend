import { pool } from '../db/connection';
import { PromoValidationRequest, PromoValidationResponse } from '../types';

export async function validatePromoCode(
  code: string,
  amount: number
): Promise<PromoValidationResponse> {
  const result = await pool.query(
    `SELECT * FROM promo_codes 
     WHERE code = $1 
     AND is_active = true
     AND (valid_from IS NULL OR valid_from <= CURRENT_DATE)
     AND (valid_until IS NULL OR valid_until >= CURRENT_DATE)`,
    [code.toUpperCase()]
  );
  
  if (result.rows.length === 0) {
    return {
      valid: false,
      discount_amount: 0,
      message: 'Invalid or expired promo code',
    };
  }
  
  const promo = result.rows[0];
  
  // Check minimum purchase requirement
  if (promo.min_purchase && amount < promo.min_purchase) {
    return {
      valid: false,
      discount_amount: 0,
      message: `Minimum purchase of $${promo.min_purchase} required`,
    };
  }
  
  let discountAmount = 0;
  
  if (promo.discount_type === 'percentage') {
    discountAmount = (amount * promo.discount_value) / 100;
    // Apply max discount if specified
    if (promo.max_discount && discountAmount > promo.max_discount) {
      discountAmount = promo.max_discount;
    }
  } else if (promo.discount_type === 'fixed') {
    discountAmount = promo.discount_value;
    // Don't exceed the purchase amount
    if (discountAmount > amount) {
      discountAmount = amount;
    }
  }
  
  return {
    valid: true,
    discount_amount: Math.round(discountAmount * 100) / 100,
  };
}

