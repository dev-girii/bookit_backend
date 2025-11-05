# Backend Setup Guide

## Quick Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file in the `backend` directory:

```bash
# Option 1: Use the interactive setup script
npm run setup-env

# Option 2: Create manually
# Copy env.example and edit:
cp env.example .env
# Then edit .env with your PostgreSQL credentials
```

### 3. PostgreSQL Setup

Make sure PostgreSQL is installed and running:

```bash
# Check if PostgreSQL is running
pg_isready

# Create the database
createdb bookit

# Or using psql:
psql -U postgres
CREATE DATABASE bookit;
\q
```

### 4. Database Configuration

You can configure the database connection in two ways:

#### Option 1: Single Connection String (Simple)

```env
DATABASE_URL=postgresql://username:password@host:port/database
```

**Examples:**
- With password: `postgresql://postgres:mypassword@localhost:5432/bookit`
- Without password: `postgresql://postgres@localhost:5432/bookit`
- Remote database: `postgresql://user:pass@db.example.com:5432/bookit`

#### Option 2: Separate Variables (Recommended)

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_NAME=bookit
```

**Note:** If both are provided, `DATABASE_URL` takes precedence.

### 5. Check Database Connection

Verify your database connection before seeding:

```bash
npm run check-db
```

This will:
- Test the database connection
- Show PostgreSQL version
- List existing tables
- Display data counts

### 6. Seed the Database

```bash
npm run seed
```

This will:
- Create all necessary tables
- Add 6 sample experiences
- Generate slots for the next 30 days
- Add promo codes (SAVE10, FLAT100, WELCOME20)

### 7. Start the Server

```bash
npm run dev
```

The API will be available at `http://localhost:3001`

## Common Issues

### Issue: "Cannot read properties of undefined (reading 'searchParams')"

**Cause**: DATABASE_URL is not set or is empty.

**Solution**:
1. Create a `.env` file in the `backend` directory
2. Add: `DATABASE_URL=postgresql://username:password@localhost:5432/bookit`
3. Replace `username` and `password` with your PostgreSQL credentials

### Issue: "password authentication failed"

**Cause**: Wrong username or password in DATABASE_URL.

**Solution**:
1. Verify your PostgreSQL username and password
2. Update DATABASE_URL in `.env`
3. Try connecting with psql: `psql -U username -d bookit`

### Issue: "database does not exist"

**Cause**: The database hasn't been created.

**Solution**:
```bash
createdb bookit
# Or
psql -U postgres -c "CREATE DATABASE bookit;"
```

### Issue: "connection refused"

**Cause**: PostgreSQL is not running.

**Solution**:
```bash
# Start PostgreSQL service
# On Windows:
net start postgresql-x64-XX

# On macOS:
brew services start postgresql

# On Linux:
sudo systemctl start postgresql
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string (optional if using separate vars) | - |
| `DB_HOST` | PostgreSQL host | `localhost` |
| `DB_PORT` | PostgreSQL port | `5432` |
| `DB_USER` | PostgreSQL username | `postgres` |
| `DB_PASSWORD` | PostgreSQL password | (empty) |
| `DB_NAME` | Database name | `bookit` |
| `PORT` | Backend server port | `3001` |
| `NODE_ENV` | Environment mode | `development` |

**Note:** If `DATABASE_URL` is provided, it takes precedence over separate variables.

## Testing the Connection

After setting up `.env`, you can test the connection:

```bash
# Check database connection and status
npm run check-db

# If successful, you'll see:
# ✅ Database connection successful!
# ✅ Database "bookit" exists and is accessible
# 📋 Existing tables: ...
# 📊 Data counts: ...

# Seed the database (after connection is verified)
npm run seed

# If successful, you'll see:
# ✅ Connected to PostgreSQL database
# 🌱 Starting database seed...
# ...
# Database seeded successfully!
```

## Commands to Check if Database Exists

### Using psql (Command Line)

```bash
# Check if database exists
psql -U postgres -lqt | cut -d \| -f 1 | grep -qw bookit && echo "Database exists" || echo "Database does not exist"

# Or list all databases and search for 'bookit'
psql -U postgres -l | grep bookit

# Connect to database (will fail if it doesn't exist)
psql -U postgres -d bookit -c "SELECT 1;"
```

### Using Node Script (Recommended)

```bash
# Use the built-in check script
npm run check-db
```

This will:
- Test the connection
- Verify database exists
- Show table information
- Display data counts

## Next Steps

After backend is set up:
1. Start the backend server: `npm run dev`
2. Set up the frontend (see `../frontend/README.md`)
3. Test the full application flow

For deployment instructions, see `../DEPLOYMENT.md`

