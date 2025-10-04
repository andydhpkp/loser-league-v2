# Loser League v2

A modern, restructured NFL "Loser League" application where users pick teams to lose each week, with no repeat picks allowed.

## Tech Stack

### Backend
- **Node.js** with **TypeScript**
- **Express.js** - Web framework
- **Sequelize** - ORM for MySQL
- **bcrypt** - Password hashing
- **express-session** - Session management
- **Zod** - Runtime validation
- **ESLint & Prettier** - Code quality

### Frontend
- **React 18** with **TypeScript**
- **Vite** - Build tool
- **React Router** - Routing
- **TanStack Query** - Data fetching/caching
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Zustand** - State management

## Project Structure

```
loser-league-v2/
├── backend/                 # Backend application
│   ├── src/
│   │   ├── config/         # Configuration (database, env)
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Sequelize models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   └── server.ts       # Entry point
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/               # Frontend application
│   ├── src/
│   │   ├── api/           # API client
│   │   ├── components/    # React components
│   │   ├── hooks/         # Custom hooks
│   │   ├── pages/         # Page components
│   │   ├── store/         # State management
│   │   ├── types/         # TypeScript types
│   │   ├── utils/         # Utility functions
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── tsconfig.json
│
└── README.md
```

## Setup

### Backend
```bash
cd backend
npm install
cp .env.example .env  # Configure your environment variables
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=3001
DB_NAME=loser_league_db
DB_USER=your_username
DB_PASSWORD=your_password
DB_HOST=localhost
SESSION_SECRET=your_session_secret
```

## Features

- User authentication and authorization
- Multiple tracks per user
- Weekly NFL game data integration
- Automatic pick validation (no repeats)
- Live scoring and elimination tracking
- Admin panel for league management
- Responsive design

## Development

- Backend runs on `http://localhost:3001`
- Frontend runs on `http://localhost:5173`

## Deployment

This application is configured for deployment on Heroku.
