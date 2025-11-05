import { pool } from '../db/connection';
import { initializeDatabase } from '../db/init';

const experiences = [
  {
    title: 'Mountain Hiking Adventure',
    description: 'Experience breathtaking views on a guided mountain hiking tour. Perfect for nature enthusiasts and adventure seekers.',
    location: 'Rocky Mountains, Colorado',
    price: 89.99,
    image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    duration_hours: 6,
    max_group_size: 12,
  },
  {
    title: 'Sunset Beach Yoga',
    description: 'Unwind with a peaceful yoga session on the beach at sunset. All levels welcome.',
    location: 'Malibu Beach, California',
    price: 45.00,
    image_url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800',
    duration_hours: 1.5,
    max_group_size: 20,
  },
  {
    title: 'City Food Tour',
    description: 'Explore local cuisine with a guided food tour through the city\'s best restaurants and street food vendors.',
    location: 'Downtown, New York',
    price: 75.00,
    image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    duration_hours: 3,
    max_group_size: 15,
  },
  {
    title: 'Wine Tasting Experience',
    description: 'Visit local vineyards and taste premium wines with expert sommeliers.',
    location: 'Napa Valley, California',
    price: 120.00,
    image_url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800',
    duration_hours: 4,
    max_group_size: 10,
  },
  {
    title: 'Historical Walking Tour',
    description: 'Discover the rich history of the city with a knowledgeable local guide.',
    location: 'Boston, Massachusetts',
    price: 35.00,
    image_url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800',
    duration_hours: 2,
    max_group_size: 25,
  },
  {
    title: 'Kayaking Adventure',
    description: 'Paddle through scenic waterways and enjoy the tranquility of nature.',
    location: 'Lake Tahoe, Nevada',
    price: 65.00,
    image_url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800',
    duration_hours: 3,
    max_group_size: 8,
  },
  {
    title: 'Hot Air Balloon Ride',
    description: 'Soar above the landscape in a colorful hot air balloon. Experience stunning aerial views and enjoy a champagne toast upon landing.',
    location: 'Sedona, Arizona',
    price: 199.99,
    image_url: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=800',
    duration_hours: 2.5,
    max_group_size: 6,
  },
  {
    title: 'Scuba Diving Expedition',
    description: 'Explore the underwater world with certified instructors. See colorful coral reefs and marine life.',
    location: 'Key Largo, Florida',
    price: 149.00,
    image_url: 'https://images.unsplash.com/photo-1551524164-687a55dd1126?w=800',
    duration_hours: 4,
    max_group_size: 8,
  },
  {
    title: 'Photography Workshop',
    description: 'Learn professional photography techniques from award-winning photographers. Capture stunning landscapes and cityscapes.',
    location: 'San Francisco, California',
    price: 95.00,
    image_url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800',
    duration_hours: 5,
    max_group_size: 12,
  },
  {
    title: 'Cooking Class: Italian Cuisine',
    description: 'Master the art of Italian cooking with hands-on lessons. Learn to make pasta, risotto, and classic desserts.',
    location: 'Little Italy, New York',
    price: 85.00,
    image_url: 'https://images.unsplash.com/photo-1556910099-8f4b0c3eb74a?w=800',
    duration_hours: 3.5,
    max_group_size: 14,
  },
  {
    title: 'Helicopter City Tour',
    description: 'See the city from above on an exhilarating helicopter tour. Get panoramic views of iconic landmarks.',
    location: 'Las Vegas, Nevada',
    price: 249.00,
    image_url: 'https://images.unsplash.com/photo-1518365050014-70fe7232897f?w=800',
    duration_hours: 1,
    max_group_size: 6,
  },
  {
    title: 'Whale Watching Cruise',
    description: 'Embark on a guided whale watching adventure. Spot humpback whales, dolphins, and other marine wildlife.',
    location: 'Monterey Bay, California',
    price: 79.00,
    image_url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    duration_hours: 3,
    max_group_size: 40,
  },
  {
    title: 'Art Gallery Tour',
    description: 'Explore contemporary and classical art collections with an art historian guide. Visit multiple galleries and studios.',
    location: 'Chelsea, New York',
    price: 55.00,
    image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
    duration_hours: 2.5,
    max_group_size: 18,
  },
  {
    title: 'Skiing & Snowboarding Day Pass',
    description: 'Hit the slopes with a full-day ski pass. Perfect for beginners and advanced skiers alike.',
    location: 'Aspen, Colorado',
    price: 125.00,
    image_url: 'https://images.unsplash.com/photo-1539667468225-eebb663053e6?w=800',
    duration_hours: 8,
    max_group_size: 50,
  },
  {
    title: 'Sunrise Desert Safari',
    description: 'Experience the desert at dawn with a guided safari. Watch the sunrise over stunning sand dunes.',
    location: 'Mojave Desert, California',
    price: 110.00,
    image_url: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800',
    duration_hours: 4,
    max_group_size: 15,
  },
  {
    title: 'Street Art Walking Tour',
    description: 'Discover hidden murals and street art in the city\'s most vibrant neighborhoods. Learn about local artists and their work.',
    location: 'Wynwood, Miami',
    price: 40.00,
    image_url: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800',
    duration_hours: 2,
    max_group_size: 20,
  },
  {
    title: 'Sailing Experience',
    description: 'Learn to sail or enjoy a relaxing cruise on a beautiful yacht. Perfect for both beginners and experienced sailors.',
    location: 'Newport, Rhode Island',
    price: 135.00,
    image_url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    duration_hours: 4,
    max_group_size: 8,
  },
  {
    title: 'Brewery Tour & Tasting',
    description: 'Visit local craft breweries and learn about the brewing process. Sample various beers and enjoy food pairings.',
    location: 'Portland, Oregon',
    price: 65.00,
    image_url: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800',
    duration_hours: 3,
    max_group_size: 16,
  },
  {
    title: 'Rock Climbing Adventure',
    description: 'Challenge yourself with guided rock climbing. All equipment provided, suitable for all skill levels.',
    location: 'Joshua Tree, California',
    price: 105.00,
    image_url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800',
    duration_hours: 5,
    max_group_size: 10,
  },
  {
    title: 'Horseback Riding Trail',
    description: 'Explore scenic trails on horseback. Experience nature from a unique perspective with trained guides.',
    location: 'Jackson Hole, Wyoming',
    price: 95.00,
    image_url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    duration_hours: 3,
    max_group_size: 12,
  },
  {
    title: 'Museum VIP Tour',
    description: 'Get exclusive access to special collections and behind-the-scenes areas. Skip the lines with a private guide.',
    location: 'Washington D.C.',
    price: 70.00,
    image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800',
    duration_hours: 2.5,
    max_group_size: 12,
  },
  {
    title: 'Sunset Cruise',
    description: 'Enjoy a romantic sunset cruise with dinner and drinks. Perfect for couples and special occasions.',
    location: 'San Diego, California',
    price: 89.00,
    image_url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    duration_hours: 2.5,
    max_group_size: 30,
  },
  {
    title: 'Zipline Canopy Tour',
    description: 'Soar through the treetops on an exhilarating zipline course. Experience the forest from above.',
    location: 'Smoky Mountains, Tennessee',
    price: 75.00,
    image_url: 'https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?w=800',
    duration_hours: 2,
    max_group_size: 10,
  },
  {
    title: 'Farm-to-Table Experience',
    description: 'Visit a local farm, learn about sustainable agriculture, and enjoy a meal made with fresh ingredients.',
    location: 'Vermont',
    price: 95.00,
    image_url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
    duration_hours: 4,
    max_group_size: 16,
  },
  {
    title: 'Jazz Night & Dinner',
    description: 'Enjoy an evening of live jazz music while dining at a renowned restaurant. Experience the local music scene.',
    location: 'New Orleans, Louisiana',
    price: 85.00,
    image_url: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800',
    duration_hours: 3,
    max_group_size: 20,
  },
];

const promoCodes = [
  {
    code: 'SAVE10',
    discount_type: 'percentage',
    discount_value: 10,
    min_purchase: 50,
    max_discount: 20,
    is_active: true,
  },
  {
    code: 'FLAT100',
    discount_type: 'fixed',
    discount_value: 100,
    min_purchase: 200,
    max_discount: null,
    is_active: true,
  },
  {
    code: 'WELCOME20',
    discount_type: 'percentage',
    discount_value: 20,
    min_purchase: null,
    max_discount: 50,
    is_active: true,
  },
];

async function seedDatabase() {
  try {
    console.log('🌱 Starting database seed...\n');
    
    // Wait a moment to ensure connection is established
    await new Promise(resolve => setTimeout(resolve, 100));
    
    console.log('📦 Initializing database schema...');
    await initializeDatabase();
    
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await pool.query('DELETE FROM bookings');
    await pool.query('DELETE FROM slots');
    await pool.query('DELETE FROM experiences');
    await pool.query('DELETE FROM promo_codes');
    
    // Insert experiences
    console.log('Seeding experiences...');
    for (const exp of experiences) {
      const result = await pool.query(
        `INSERT INTO experiences (title, description, location, price, image_url, duration_hours, max_group_size)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id`,
        [exp.title, exp.description, exp.location, exp.price, exp.image_url, exp.duration_hours, exp.max_group_size]
      );
      
      const experienceId = result.rows[0].id;
      
      // Create slots for the next 30 days
      const slots = [];
      const today = new Date();
      
      for (let i = 1; i <= 60; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        // Create 2-4 slots per day (more variety)
        const slotsPerDay = Math.floor(Math.random() * 3) + 2;
        
        for (let j = 0; j < slotsPerDay; j++) {
          // More varied start times: 8 AM, 10 AM, 12 PM, 2 PM, 4 PM, 6 PM
          const hourOptions = [8, 10, 12, 14, 16, 18];
          const hour = hourOptions[j % hourOptions.length];
          const startTime = `${hour.toString().padStart(2, '0')}:00:00`;
          
          // Calculate end time properly handling decimal hours
          const durationHours = Number(exp.duration_hours);
          const totalMinutes = Math.floor(durationHours * 60);
          const endHour = hour + Math.floor(totalMinutes / 60);
          const endMinute = totalMinutes % 60;
          const endTime = `${endHour.toString().padStart(2, '0')}:${endMinute.toString().padStart(2, '0')}:00`;
          
          // More spots available: 5-15 spots
          const availableSpots = Math.floor(Math.random() * 11) + 5;
          
          slots.push({
            experience_id: experienceId,
            date: date.toISOString().split('T')[0],
            start_time: startTime,
            end_time: endTime,
            available_spots: availableSpots,
          });
        }
      }
      
      // Insert slots
      for (const slot of slots) {
        await pool.query(
          `INSERT INTO slots (experience_id, date, start_time, end_time, available_spots)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (experience_id, date, start_time) DO NOTHING`,
          [slot.experience_id, slot.date, slot.start_time, slot.end_time, slot.available_spots]
        );
      }
    }
    
    // Insert promo codes
    console.log('Seeding promo codes...');
    for (const promo of promoCodes) {
      await pool.query(
        `INSERT INTO promo_codes (code, discount_type, discount_value, min_purchase, max_discount, is_active)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [promo.code, promo.discount_type, promo.discount_value, promo.min_purchase, promo.max_discount, promo.is_active]
      );
    }
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

