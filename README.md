# Online Banking Mini Project

A full-stack online banking application built with the MERN stack (MongoDB, Express, React, Node.js) featuring user authentication, account management, transactions, and expense tracking.

## Features

- **User Authentication**: Secure login/registration with JWT tokens
- **Account Management**: Multiple account types (checking, savings)
- **Transaction Management**: Create and view transactions with categorization
- **Expense Tracking**: Monthly insights and category management
- **Financial Tips**: Daily financial advice
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS

## Tech Stack

### Backend
- **Node.js** + **Express.js** - Server framework
- **MongoDB** + **Mongoose** - Database and ODM
- **bcrypt** - Password hashing
- **jsonwebtoken** - JWT authentication
- **dotenv** - Environment variables

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client

## Project Structure

```
banking-app/
├── backend/
│   ├── src/
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # Express routes
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Auth middleware
│   │   ├── seeds/           # Seed data
│   │   └── server.js        # Server entry point
│   └── .env.example         # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context
│   │   ├── services/        # API services
│   │   └── main.jsx         # App entry point
│   ├── index.html
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd banking-app
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Setup Backend**
   ```bash
   cd backend
   npm install
   cp ../.env.example .env
   ```

4. **Configure Environment Variables**
   Edit the `.env` file in the backend directory:
   ```
   MONGODB_URI=mongodb://localhost:27017/banking-app
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   PORT=5000
   ```

5. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

2. **Seed the Database** (optional - creates demo data)
   ```bash
   cd backend
   node src/seeds/seedData.js
   ```

3. **Start the Development Servers**
   
   From the root directory:
   ```bash
   npm run dev
   ```
   
   Or start servers separately:
   ```bash
   # Backend (in one terminal)
   npm run server
   
   # Frontend (in another terminal)
   npm run client
   ```

4. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000/api

## Demo Credentials

After running the seed script, you can use these credentials:

- **Email**: john@example.com
- **Password**: demo123

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Accounts
- `GET /api/accounts` - Get user accounts
- `GET /api/accounts/:id/balance` - Get account balance

### Transactions
- `POST /api/transactions` - Create new transaction
- `GET /api/transactions` - Get transactions with filters

### Categories
- `GET /api/categories` - Get user categories
- `PUT /api/categories/:id` - Update category
- `GET /api/categories/insights/monthly` - Get monthly expense insights

### Tips
- `GET /api/tips/today` - Get tip of the day

## Available Scripts

- `npm run dev` - Run both frontend and backend concurrently
- `npm run server` - Run backend only
- `npm run client` - Run frontend only
- `npm run build` - Build frontend for production
- `npm run seed` - Seed database with demo data

## Data Models

### User
```javascript
{
  name: String,
  email: String (unique),
  passwordHash: String,
  createdAt: Date
}
```

### Account
```javascript
{
  userId: ObjectId,
  type: String (checking/savings),
  numberMasked: String,
  balance: Number,
  updatedAt: Date
}
```

### Transaction
```javascript
{
  accountId: ObjectId,
  amount: Number,
  type: String (debit/credit),
  counterparty: String,
  categoryId: ObjectId,
  note: String,
  createdAt: Date
}
```

### Category
```javascript
{
  userId: ObjectId,
  name: String,
  icon: String,
  color: String
}
```

## Security Notes

This is a demo project for educational purposes. For production use:
- Use stronger JWT secrets
- Implement rate limiting
- Add input validation and sanitization
- Use HTTPS
- Implement proper error handling
- Add logging and monitoring

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
