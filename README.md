# SalesFlow CRM - Full Stack Application

A comprehensive Customer Relationship Management system for freelancers, small businesses, and sales teams.

## Project Structure

```
SalesFlow-CRM/
├── backend/          # Node.js + Express API server
│   ├── models/       # MongoDB schemas
│   ├── controllers/  # Business logic
│   ├── routes/       # API endpoints
│   ├── middleware/   # Authentication & authorization
│   ├── server.js     # Entry point
│   └── package.json
├── frontend/         # React + Tailwind CSS
│   ├── src/
│   │   ├── pages/    # Route pages
│   │   ├── components/ # Reusable components
│   │   ├── services/ # API integration
│   │   ├── context/  # Auth context
│   │   ├── hooks/    # Custom hooks
│   │   └── App.js    # Main app
│   ├── public/
│   └── package.json
└── README.md
```

## Features

### 📌 Authentication & Role Management
- JWT-based login/signup
- Roles: Admin, Sales Agent
- Admin can add/remove users and assign leads

### 📌 Customer & Lead Management
- Create and manage customers
- Track leads through 6 stages: New, Contacted, Follow-up, Proposal Sent, Closed Won/Lost
- Attach notes to leads
- Link tasks to leads

### 📌 Dashboard Analytics
- Total leads count
- Lead conversion rate
- Leads breakdown by stage
- Sales performance per agent

### 📌 Task Management
- Create tasks linked to leads
- Set due dates and status
- Assign to team members
- Mark as pending/done

### 📌 Search & Filters
- Filter by lead stage
- Filter by assigned agent
- Filter by date

## Getting Started

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Configure MongoDB connection in `.env`:
```
MONGODB_URI=mongodb://localhost:27017/salesflow-crm
JWT_SECRET=your_jwt_secret_key_here
```

5. Start the server:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

App runs on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Leads (Protected)
- `GET /api/leads` - Get all leads
- `GET /api/leads/:id` - Get single lead
- `POST /api/leads` - Create lead
- `PUT /api/leads/:id` - Update lead
- `DELETE /api/leads/:id` - Delete lead
- `POST /api/leads/:id/notes` - Add note

### Customers (Protected)
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Tasks (Protected)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Users (Protected, Admin only)
- `GET /api/users` - Get all users
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Dashboard (Protected)
- `GET /api/dashboard/stats` - Get dashboard statistics

## Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Password**: bcryptjs

### Frontend
- **UI Framework**: React 18
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: React Icons

## Default Users (After Setup)

You can create admin and sales agent accounts during registration.

## Development

### Backend Development
```bash
cd backend
npm run dev    # Start with nodemon for auto-reload
npm test       # Run tests
```

### Frontend Development
```bash
cd frontend
npm start      # Start development server
npm run build  # Build for production
```

## Database Models

### User
- id, name, email, password, role (Admin/Sales Agent), createdAt

### Customer
- id, name, email, phone, company, address, createdAt, updatedAt

### Lead
- id, customerId, stage, value, assignedTo, notes[], createdAt, updatedAt

### Task
- id, leadId, assignedTo, description, dueDate, status (Pending/Done), createdAt

## License

MIT
