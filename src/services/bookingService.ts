import { pool } from '../db/connection';
import { Booking, BookingRequest } from '../types';
import { getSlotById } from './experienceService';
import { validatePromoCode } from './promoService';

export async function createBooking(
  bookingData: BookingRequest
): Promise<Booking> {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    // Check if slot exists and has available spots
    const slot = await getSlotById(bookingData.slot_id);
    if (!slot) {
      throw new Error('Slot not found');
    }
    
    if (slot.available_spots < bookingData.number_of_guests) {
      throw new Error('Not enough available spots');
    }
    
    // Get experience to calculate price
    const experienceResult = await client.query(
      'SELECT price FROM experiences WHERE id = $1',
      [bookingData.experience_id]
    );
    
    if (experienceResult.rows.length === 0) {
      throw new Error('Experience not found');
    }
    
    const basePrice = parseFloat(experienceResult.rows[0].price);
    const subtotal = basePrice * bookingData.number_of_guests;
    
    // Calculate discount if promo code provided
    let discountAmount = 0;
    if (bookingData.promo_code) {
      const promoValidation = await validatePromoCode(
        bookingData.promo_code,
        subtotal
      );
      if (promoValidation.valid) {
        discountAmount = promoValidation.discount_amount;
      }
    }
    
    const totalAmount = subtotal - discountAmount;
    
    // Create booking
    const bookingResult = await client.query(
      `INSERT INTO bookings 
       (experience_id, slot_id, customer_name, customer_email, customer_phone, 
        number_of_guests, promo_code, discount_amount, total_amount)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [
        bookingData.experience_id,
        bookingData.slot_id,
        bookingData.customer_name,
        bookingData.customer_email,
        bookingData.customer_phone || null,
        bookingData.number_of_guests,
        bookingData.promo_code || null,
        discountAmount,
        totalAmount,
      ]
    );
    
    // Update slot availability
    await client.query(
      'UPDATE slots SET available_spots = available_spots - $1 WHERE id = $2',
      [bookingData.number_of_guests, bookingData.slot_id]
    );
    
    await client.query('COMMIT');
    
    return bookingResult.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

export async function getBookingById(id: number): Promise<Booking | null> {
  const result = await pool.query(
    'SELECT * FROM bookings WHERE id = $1',
    [id]
  );
  return result.rows[0] || null;
}

