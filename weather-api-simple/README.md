# Simple Weather API

A minimal Weather API service built with Node.js, TypeScript, and Express.

## Features

- ✅ TypeScript support
- ✅ Express.js framework
- ✅ Simple weather endpoint
- ✅ Health check
- ✅ CORS enabled
- ✅ Environment configuration

## API Endpoints

- `GET /health` - Health check
- `GET /weather-data?city=London` - Get weather by city
- `GET /weather-data?lat=40.7128&lon=-74.0060` - Get weather by coordinates

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Usage Examples

```bash
# Health check
curl http://localhost:3001/health

# Get weather by city
curl http://localhost:3001/weather-data?city=London

# Get weather by coordinates
curl http://localhost:3001/weather-data?lat=40.7128&lon=-74.0060
```

The API returns mock weather data for demonstration purposes.
