# CRUD Application

A full-stack CRUD (Create, Read, Update, Delete) application with a React frontend and Node.js/TypeScript backend.

## 🚀 Features

- **Frontend**: Built with React, TypeScript, and Vite
- **Backend**: Fastify server with TypeScript
- **Styling**: Tailwind CSS for modern UI components
- **State Management**: Built-in React hooks and context
- **Form Handling**: React Hook Form with validation
- **Markdown Support**: Rich text editing with MD Editor
- **Authentication**: JWT-based authentication system

## 📁 Project Structure

```
crud-app/
├── backend/               # Backend server
│   ├── src/
│   │   ├── lib/          # Shared utilities and config
│   │   ├── models/       # Database models
│   │   ├── plugins/      # Fastify plugins
│   │   ├── routes/       # API routes
│   │   └── app.ts        # Main application file
│   └── package.json      # Backend dependencies
│
└── frontend/             # Frontend application
    ├── public/           # Static files
    ├── src/
    │   ├── components/   # Reusable UI components
    │   ├── pages/        # Page components
    │   ├── store/        # State management
    │   └── App.tsx       # Main application component
    └── package.json      # Frontend dependencies
```

## 🛠️ Prerequisites

- Node.js (v16 or later)
- pnpm (v8 or later)
- Git

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd crud-app
```

### 2. Set up the backend

```bash
cd backend
pnpm install
cp .env.example .env  # Update with your configuration
pnpm dev
```

### 3. Set up the frontend

In a new terminal:

```bash
cd frontend
pnpm install
pnpm dev
```

The application should now be running on `http://localhost:5173`

## 🔧 Environment Variables

### Backend (`.env`)

```
MONGO_URL=mongodb://localhost:27017
MONGO_DB_NAME=crud-app
MONGO_DB_USER=admin
MONGO_DB_PASSWORD=1234
PORT=3000
SECRET_JWT=jwt1234
SECRET_COOKIE=cookie1234
CLIENT_URL=http://localhost:5173
```

## 📚 Available Scripts

### Backend
- `pnpm dev`: Start development server with hot-reload
- `pnpm start`: Start production server

### Frontend
- `pnpm dev`: Start development server
- `pnpm build`: Build for production
- `pnpm preview`: Preview production build
- `pnpm lint`: Run ESLint

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
