export interface Experience {
  id: number;
  title: string;
  description: string;
  location: string;
  price: number;
  image_url: string | null;
  duration_hours: number | null;
  max_group_size: number | null;
  created_at: Date;
  updated_at: Date;
}

export interface Slot {
  id: number;
  experience_id: number;
  date: string;
  start_time: string;
  end_time: string;
  available_spots: number;
  is_active: boolean;
  created_at: Date;
}

export interface Booking {
  id: number;
  experience_id: number;
  slot_id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string | null;
  number_of_guests: number;
  promo_code: string | null;
  discount_amount: number;
  total_amount: number;
  status: string;
  created_at: Date;
}

export interface PromoCode {
  id: number;
  code: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  min_purchase: number | null;
  max_discount: number | null;
  is_active: boolean;
  valid_from: Date | null;
  valid_until: Date | null;
}

export interface BookingRequest {
  experience_id: number;
  slot_id: number;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  number_of_guests: number;
  promo_code?: string;
}

export interface PromoValidationRequest {
  code: string;
  amount: number;
}

export interface PromoValidationResponse {
  valid: boolean;
  discount_amount: number;
  message?: string;
}

