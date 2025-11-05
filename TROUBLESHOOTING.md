# Troubleshooting Guide

## Common Errors and Solutions

### Error: "Cannot read properties of undefined (reading 'searchParams')"

**Cause**: The database connection string is undefined or empty when passed to PostgreSQL.

**Solutions**:

1. **Create a `.env` file** in the `backend` directory:
   ```bash
   cd backend
   cp env.example .env
   ```

2. **Edit `.env`** with your PostgreSQL credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_NAME=bookit
   ```

3. **Or use a single connection string**:
   ```env
   DATABASE_URL=postgresql://postgres:password@localhost:5432/bookit
   ```

4. **Verify the file exists**:
   ```bash
   # Windows
   type backend\.env
   
   # Linux/macOS
   cat backend/.env
   ```

5. **Check file location**: The `.env` file must be in the `backend` directory, not the root.

### Error: "password authentication failed"

**Cause**: Wrong username or password.

**Solutions**:
1. Verify your PostgreSQL username and password
2. Test connection manually:
   ```bash
   psql -U postgres -d bookit
   ```
3. Update `.env` with correct credentials

### Error: "database does not exist"

**Cause**: The database hasn't been created.

**Solution**:
```bash
# Create the database
createdb bookit

# Or using psql
psql -U postgres
CREATE DATABASE bookit;
\q
```

### Error: "connection refused"

**Cause**: PostgreSQL is not running.

**Solutions**:

**Windows**:
```cmd
# Check if PostgreSQL service is running
sc query postgresql-x64-XX

# Start PostgreSQL service
net start postgresql-x64-XX
```

**macOS**:
```bash
# Check status
brew services list

# Start PostgreSQL
brew services start postgresql
```

**Linux**:
```bash
# Check status
sudo systemctl status postgresql

# Start PostgreSQL
sudo systemctl start postgresql
```

### Error: "ECONNREFUSED" or "Connection timeout"

**Cause**: PostgreSQL is not accessible on the specified host/port.

**Solutions**:
1. Check if PostgreSQL is running: `pg_isready`
2. Verify host and port in `.env`:
   ```env
   DB_HOST=localhost  # or your actual host
   DB_PORT=5432       # verify this is correct
   ```
3. Check PostgreSQL is listening on the correct port:
   ```bash
   # Windows
   netstat -an | findstr 5432
   
   # Linux/macOS
   netstat -an | grep 5432
   ```

### Error: "Module not found" or Import errors

**Cause**: Dependencies not installed.

**Solution**:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### Error: "Cannot find module 'tsx'"

**Cause**: TypeScript execution tool not installed.

**Solution**:
```bash
cd backend
npm install
# tsx should be in devDependencies
```

## Verification Steps

### 1. Check Environment Variables

```bash
# Windows (PowerShell)
cd backend
Get-Content .env

# Linux/macOS
cd backend
cat .env
```

### 2. Test Database Connection Manually

```bash
# Test connection
psql -U postgres -d bookit -c "SELECT 1;"

# If successful, you'll see:
#  ?column?
# ----------
#         1
```

### 3. Use the Built-in Check Script

```bash
cd backend
npm run check-db
```

This will:
- Test the connection
- Show PostgreSQL version
- List tables
- Display data counts

### 4. Check if .env File is Being Loaded

Add a temporary log in `backend/src/db/connection.ts` or check the console output when running:
```bash
npm run check-db
```

You should see: `🔗 Database connection: postgresql://postgres@localhost:5432/bookit`

## Still Having Issues?

1. **Check the exact error message** - it often contains helpful clues
2. **Verify PostgreSQL installation**:
   ```bash
   psql --version
   ```
3. **Check PostgreSQL logs** for more details:
   - Windows: `C:\Program Files\PostgreSQL\<version>\data\log\`
   - Linux: `/var/log/postgresql/`
   - macOS: Check with `brew services info postgresql`
4. **Try connecting with pgAdmin or DBeaver** to verify credentials work
5. **Check file permissions** - ensure `.env` file is readable

## Quick Fix Checklist

- [ ] `.env` file exists in `backend/` directory
- [ ] `.env` contains valid database credentials
- [ ] PostgreSQL is running
- [ ] Database `bookit` exists
- [ ] Dependencies installed (`npm install`)
- [ ] No syntax errors in `.env` file (no quotes around values unless needed)
- [ ] No trailing spaces in `.env` values

## Getting Help

If you're still stuck:
1. Run `npm run check-db` and share the output
2. Check the exact error message
3. Verify your PostgreSQL version: `psql --version`
4. Share your `.env` file structure (without actual passwords)

