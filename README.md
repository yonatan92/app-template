# Full Stack App Template

A comprehensive monorepo template containing:

1. **Express Service** (`apps/express-service`) - Node.js TypeScript Express API
2. **NestJS Service** (`apps/nestjs-service`) - NestJS microservice
3. **React App** (`apps/react-app`) - React frontend application

## Project Structure

```
app-template/
├── apps/
│   ├── express-service/    # Node.js Express API
│   ├── nestjs-service/     # NestJS microservice
│   └── react-app/          # React frontend
├── packages/               # Shared packages
└── package.json            # Root package.json with workspaces
```

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
# Install all dependencies
npm install

# Install dependencies for all workspaces
npm run install:all
```

### Development

```bash
# Run all services concurrently
npm run dev

# Run individual services
npm run dev:express    # Express service only
npm run dev:nestjs     # NestJS service only
npm run dev:react      # React app only
```

### Build

```bash
# Build all applications
npm run build
```

## Services

### 1. Express Service (Port 3001)

- TypeScript
- Express.js
- CORS enabled
- Environment configuration
- Health check endpoint
- User management API

### 2. NestJS Service (Port 3002)

- NestJS framework
- TypeScript
- Swagger documentation
- Health check
- Modular architecture

### 3. React App (Port 3000)

- React 18
- TypeScript
- Vite build tool
- Modern UI components
- Service integration

## API Endpoints

### Express Service

- `GET /health` - Health check
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### NestJS Service

- `GET /health` - Health check
- `GET /` - Service info
- Additional endpoints coming soon...

## Environment Configuration

Each service has its own `.env` file:

- `apps/express-service/.env`
- `apps/nestjs-service/.env`
- `apps/react-app/.env`

## License

MIT
