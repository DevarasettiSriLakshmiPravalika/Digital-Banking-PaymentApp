# Digital Banking Payment Application

A full-stack digital banking application with user authentication, payment transfers, and admin management.

## Tech Stack

**Frontend:**
- React (Vite)
- React Router
- Axios
- Context API

**Backend:**
- Spring Boot 3.2.0
- Spring Security
- JWT Authentication
- JPA/Hibernate
- MySQL

## Features

### User Features
- Register and Login
- View Profile and Balance
- Deposit Money
- Transfer Money using Payment ID
- View Transaction History

### Admin Features
- Hardcoded Login (username: admin, password: admin123)
- View All Users
- View All Transactions
- Block/Unblock Users
- View System Statistics

## Setup Instructions

### Prerequisites
- Java 17+
- Maven
- Node.js 18+
- MySQL 8.0+

### Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE banking_db;
```

2. Update database credentials in `backend/src/main/resources/application.properties` if needed:
```properties
spring.datasource.username=root
spring.datasource.password=root
```

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Build and run:
```bash
mvn clean install
mvn spring-boot:run
```

Backend will run on `http://localhost:8080`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user/admin

### User Endpoints (Requires USER role)
- `GET /user/profile` - Get user profile
- `POST /user/deposit` - Deposit money
- `POST /user/transfer` - Transfer money
- `GET /user/transactions` - Get transaction history

### Admin Endpoints (Requires ADMIN role)
- `GET /admin/users` - Get all users
- `GET /admin/transactions` - Get all transactions
- `PUT /admin/block/{userId}` - Block user
- `PUT /admin/unblock/{userId}` - Unblock user
- `GET /admin/stats` - Get system statistics

## Default Admin Credentials
- Username: `admin`
- Password: `admin123`

## Project Structure

```
backend/
├── src/main/java/com/banking/paymentapp/
│   ├── entity/          # JPA Entities
│   ├── dto/             # Data Transfer Objects
│   ├── repository/      # JPA Repositories
│   ├── service/         # Business Logic
│   ├── controller/      # REST Controllers
│   ├── security/        # JWT & Security Config
│   └── config/          # Application Config

frontend/
├── src/
│   ├── components/      # Reusable Components
│   ├── pages/           # Page Components
│   ├── context/         # React Context
│   ├── services/        # API Services
│   └── App.jsx          # Main App Component
```

## Key Features Implementation

### Payment Transfer Logic
- Validates amount > 0
- Checks sender is not blocked
- Prevents self-transfer
- Validates receiver payment ID
- Checks sufficient balance
- Uses @Transactional for atomic operations
- Creates transaction records

### Security
- JWT-based authentication
- BCrypt password encoding
- Role-based access control (USER/ADMIN)
- Protected routes on frontend
- CORS configuration for frontend

### Database Schema
- `users` table with unique email, account_number, and payment_id
- `transactions` table with foreign keys to users
- Auto-generated IDs and timestamps

## Testing

1. Register a new user
2. Login with user credentials
3. Deposit money
4. Register another user
5. Transfer money using payment ID
6. Login as admin (admin/admin123)
7. View users and transactions
8. Block/Unblock users

## Notes

- Payment IDs are auto-generated as PAY10001, PAY10002, etc.
- Account numbers are auto-generated with timestamp
- Admin login is hardcoded and not stored in database
- All monetary values are stored as Double
- Transactions are atomic using Spring @Transactional
