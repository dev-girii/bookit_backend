# BookIt Backend API

Express.js backend API for the BookIt application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file:
```
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/bookit
NODE_ENV=development
```

3. Create the database:
```bash
createdb bookit
```

4. Seed the database:
```bash
npm run seed
```

5. Start the server:
```bash
npm run dev
```

The API will be available at `http://localhost:3001`

## API Endpoints

- `GET /api/experiences` - Get all experiences
- `GET /api/experiences/:id` - Get experience by ID
- `GET /api/experiences/:id/slots` - Get available slots for an experience
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings/:id` - Get booking by ID
- `POST /api/promo/validate` - Validate a promo code

