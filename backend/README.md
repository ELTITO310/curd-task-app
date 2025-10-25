# Backend API for Task Management System

A RESTful API built with Fastify, TypeScript, and MongoDB for a task management application. This backend provides user authentication and task management functionality.

## 🚀 Features

- **User Authentication**
  - User registration and login with JWT
  - Password hashing with bcrypt
  - Protected routes with JWT authentication

- **Task Management**
  - Create, read, update, and delete tasks
  - Associate tasks with users
  - Timestamp tracking for task creation and updates

- **API Features**
  - Type-safe with TypeScript
  - Request validation using Zod
  - CORS enabled for frontend integration
  - Environment variable configuration

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Fastify
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Validation**: Zod
- **Package Manager**: pnpm
- **Language**: TypeScript

## 📦 Prerequisites

- Node.js (v14 or higher)
- pnpm (v7 or higher)
- MongoDB (local or remote instance)
- Environment variables (see `.env.example` below)

## 🔧 Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
MONGO_URL=mongodb://localhost:27017
MONGO_DB_NAME=crud-app
MONGO_DB_USER=admin
MONGO_DB_PASSWORD=1234
PORT=3000
SECRET_JWT=jwt1234
SECRET_COOKIE=cookie1234
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd crud-app/backend
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   pnpm run dev
   ```
   The server will start on `http://localhost:3000` by default.

## 📚 API Documentation

### Authentication

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login user and get JWT token
- `GET /api/users/me` - Get current user profile (protected)

### Tasks (All require authentication)

- `GET /api/tasks` - Get all tasks for the authenticated user
- `POST /api/tasks` - Create a new task
- `GET /api/tasks/:id` - Get a specific task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task

## 🧪 Testing

To run tests (if available):

```bash
pnpm test
```

## 🏗️ Project Structure

```
src/
├── app.ts              # Main application setup
├── index.ts            # Application entry point
├── lib/                # Utility functions
├── models/             # Database models
│   ├── task/          # Task model and types
│   └── user/          # User model and types
├── plugins/           # Fastify plugins
└── routes/            # API routes
    ├── task/         # Task-related routes
    └── user/         # User-related routes
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Fastify for the blazing fast web framework
- MongoDB for the flexible NoSQL database
- All contributors who have helped improve this project
