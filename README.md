# Monthly Budget Management System

A full-stack web application for managing personal income and expenses with user authentication, data visualization, and transaction tracking.

## Features

- **User Authentication**: Secure registration and login with JWT
- **Income Management**: Add and track income sources
- **Expense Management**: Categorized expense tracking
- **Dashboard**: Visual summary with charts
- **Transaction History**: Complete transaction log with filtering
- **Date Filtering**: Filter data by date ranges
- **Responsive Design**: Works on desktop and mobile devices
- **Data Visualization**: Expense categories chart using Chart.js

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5/CSS3** - Structure and styling
- **Bootstrap 5** - UI framework
- **JavaScript (ES6+)** - Client-side logic
- **Chart.js** - Data visualization
- **Bootstrap Icons** - Icon library

## Project Structure

```
budget-management-system/
├── backend/
│   ├── config/
│   │   └── database.js          # Database connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── incomeController.js  # Income management
│   │   ├── expenseController.js # Expense management
│   │   └── dashboardController.js # Dashboard data
│   ├── middleware/
│   │   └── auth.js              # JWT middleware
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Income.js            # Income model
│   │   └── Expense.js           # Expense model
│   ├── routes/
│   │   ├── auth.js              # Auth routes
│   │   ├── income.js            # Income routes
│   │   ├── expenses.js          # Expense routes
│   │   └── dashboard.js         # Dashboard routes
│   ├── .env                     # Environment variables
│   ├── package.json             # Backend dependencies
│   └── server.js                # Main server file
├── frontend/
│   ├── css/
│   │   └── style.css            # Custom styles
│   ├── js/
│   │   ├── api.js               # API client
│   │   └── main.js              # Main application logic
│   └── index.html               # Single page application
├── database_schema.sql          # Database schema
└── README.md                    # This file
```

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- npm (Node Package Manager)

### 1. Database Setup

1. Start your MySQL server
2. Create the database using the provided schema:

```bash
mysql -u root -p < database_schema.sql
```

Or manually execute the SQL commands in `database_schema.sql`

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
- Open `.env` file
- Update database credentials if needed:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=budget_management
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=3000
```

4. Start the backend server:
```bash
npm start
```

For development with auto-restart:
```bash
npm run dev
```

### 3. Frontend Setup

The frontend is served by the Express backend, so no additional setup is needed. The application will be available at `http://localhost:3000`

## Usage

1. **Register**: Create a new account with email and password
2. **Login**: Access your dashboard with your credentials
3. **Add Income**: Record your income sources and amounts
4. **Add Expenses**: Track expenses by category
5. **View Dashboard**: Monitor your financial summary
6. **Check Transactions**: View and manage all transactions
7. **Filter Data**: Use date filters to analyze specific periods

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Income
- `POST /api/income` - Add income (protected)
- `GET /api/income` - Get user income (protected)
- `DELETE /api/income/:incomeId` - Delete income (protected)

### Expenses
- `POST /api/expenses` - Add expense (protected)
- `GET /api/expenses` - Get user expenses (protected)
- `DELETE /api/expenses/:expenseId` - Delete expense (protected)

### Dashboard
- `GET /api/dashboard/summary` - Get financial summary (protected)
- `GET /api/dashboard/transactions` - Get all transactions (protected)

## Database Schema

### Users Table
- `user_id` (Primary Key)
- `name` (VARCHAR)
- `email` (VARCHAR, Unique)
- `password` (VARCHAR, hashed)
- `created_at` (TIMESTAMP)

### Income Table
- `income_id` (Primary Key)
- `user_id` (Foreign Key)
- `amount` (DECIMAL)
- `source` (VARCHAR)
- `date` (DATE)
- `created_at` (TIMESTAMP)

### Expenses Table
- `expense_id` (Primary Key)
- `user_id` (Foreign Key)
- `amount` (DECIMAL)
- `category` (VARCHAR)
- `description` (TEXT)
- `date` (DATE)
- `created_at` (TIMESTAMP)

## Security Features

- Password hashing with bcryptjs
- JWT token-based authentication
- CORS protection
- Input validation and sanitization
- SQL injection prevention with parameterized queries

## Sample Data

The database schema includes commented sample data that you can uncomment to test the application with pre-populated data.

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check MySQL server is running
   - Verify database credentials in `.env`
   - Ensure database `budget_management` exists

2. **Port Already in Use**
   - Change PORT in `.env` file
   - Kill existing process on port 3000

3. **CORS Issues**
   - Ensure frontend is served from the same backend server
   - Check CORS configuration in `server.js`

4. **JWT Token Issues**
   - Clear browser localStorage
   - Check JWT_SECRET in `.env`

### Development Tips

- Use browser developer tools to debug API calls
- Check console for JavaScript errors
- Monitor backend logs for server-side issues
- Use MySQL Workbench or similar tool to inspect database

## License

This project is open source and available under the MIT License.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For issues and questions, please create an issue in the repository or contact the development team.
