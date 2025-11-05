import { Router } from 'express';
import { z } from 'zod';
import { createBooking, getBookingById } from '../services/bookingService';

const router = Router();

const bookingSchema = z.object({
  experience_id: z.number().int().positive(),
  slot_id: z.number().int().positive(),
  customer_name: z.string().min(1),
  customer_email: z.string().email(),
  customer_phone: z.string().optional(),
  number_of_guests: z.number().int().positive(),
  promo_code: z.string().optional(),
});

router.post('/', async (req, res) => {
  try {
    const validationResult = bookingSchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Invalid booking data',
        details: validationResult.error.errors,
      });
    }
    
    const booking = await createBooking(validationResult.data);
    res.status(201).json(booking);
  } catch (error: any) {
    console.error('Error creating booking:', error);
    
    if (error.message === 'Slot not found' || error.message === 'Experience not found') {
      return res.status(404).json({ error: error.message });
    }
    
    if (error.message === 'Not enough available spots') {
      return res.status(400).json({ error: error.message });
    }
    
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid booking ID' });
    }
    
    const booking = await getBookingById(id);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    
    res.json(booking);
  } catch (error) {
    console.error('Error fetching booking:', error);
    res.status(500).json({ error: 'Failed to fetch booking' });
  }
});

export default router;

