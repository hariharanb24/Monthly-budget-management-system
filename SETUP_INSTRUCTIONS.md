# Quick Setup Guide

## Step 1: Database Setup
```bash
# Start MySQL service
sudo systemctl start mysql

# Create database and tables
mysql -u root -p < database_schema.sql
```

## Step 2: Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment (edit .env file)
nano .env

# Start server
npm start
```

## Step 3: Access Application
Open browser and go to: http://localhost:3000

## Default Test Credentials
After setup, you can register a new account or use the sample data by uncommenting the INSERT statements in database_schema.sql.

## Common Commands
```bash
# Start development server with auto-restart
npm run dev

# View logs
tail -f /var/log/mysql/error.log

# Access MySQL
mysql -u root -p budget_management
```

## Troubleshooting
- If port 3000 is busy, change PORT in .env
- If database connection fails, check MySQL credentials
- Clear browser cache if login issues persist
