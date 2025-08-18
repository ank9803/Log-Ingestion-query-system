# Log Ingestion and Querying System

This project is a full-stack logging tool built with **Node.js (Express)** for the backend and **React** for the frontend. It allows ingestion of log entries via a REST API and provides a UI to search, filter, and view logs in real time with optimized performance through virtualization and pagination.

---

## Project Structure

```
project-root/
│
├── backend/                # Node.js + Express backend
│   ├── package.json
│   ├── server.js
│   ├── Dockerfile
│   ├── .env
│   └── ...                 # other backend files
│
├── frontend/               # React frontend
│   ├── package.json
│   ├── src/
│   ├── Dockerfile
│   ├── .env
│   └── ...                 # other frontend files
│
├── docker-compose.yml      # Docker 
└── README.md
```

---

## Quick Start with Docker

### Prerequisites
- Docker
- Docker Compose

### Run with Docker Compose

```bash
# Clone the repository
git clone <repository-url>
cd project-root

# Start all services
docker-compose up --build

# Or run in background
docker-compose up -d --build
```

This will start:
- Backend server on `http://localhost:3000`
- Frontend application on `http://localhost:5173`

### Stop Services

```bash
docker-compose down
```

---

## Backend Setup

**Technologies:** Node.js, Express.js  
**Persistence:** Single JSON file database (`logs.json`)

### Local Development

#### Install Dependencies

```bash
cd backend
npm install
```

#### Environment Variables

Create `backend/.env`:

```env
PORT=3000
```

#### Run Server

```bash
npm run build && npm run start
```

### API Endpoints

#### POST `/logs` – Ingest a single log entry

**Request Body Example:**

```json
{
  "level": "error",
  "message": "Failed to connect to database",
  "resourceId": "server-1234",
  "timestamp": "2023-09-15T08:00:00Z",
  "traceId": "abc-xyz-123",
  "spanId": "span-456",
  "commit": "5e5342f",
  "metadata": {"parentResourceId": "server-5678"}
}
```

**Responses:**
- `201 Created` → Returns saved log
- `400 Bad Request` → Invalid schema
- `500 Internal Server Error` → Server failure

#### GET `/logs` – Retrieve logs with optional filters

**Query Parameters (all optional, combinable):**
- `level`, `message`, `resourceId`, `timestamp_start`, `timestamp_end`, `traceId`, `spanId`, `commit`
- `page` (for pagination, default: 1)
- `limit` (items per page, default: 50)

**Response:**
- `200 OK` → Array of matching logs in reverse-chronological order with pagination metadata
- `500 Internal Server Error` → Server failure

---

## Frontend Setup

**Technologies:** React, Hooks (useState, useEffect), react-virtuoso  
**Performance Optimizations:** Virtualization, Pagination

### Local Development

#### Install Dependencies

```bash
cd frontend
npm install
```

#### Environment Variables

Create `frontend/.env`:

```env
VITE_BACKEND_URL=http://localhost:3000
```

#### Run Frontend

```bash
npm run dev
```
### Features

- **Filter logs** by message, level, resourceId, and timestamp range
- **Combine multiple filters** for precise log searching
- **Dynamic updating** of log view as filters change
- **Visual distinction** of log levels: error=red, warn=yellow, info=blue/grey
- **Optimized performance** with virtualization and pagination:
  - **Downward scrolling**: Pagination automatically loads more logs
  - **Backward scrolling**: react-virtuoso virtualization for smooth scrolling through large datasets

---

## Performance Optimizations

### Frontend Virtualization

The frontend implements two key optimizations for handling large log datasets:

1. **Pagination for Downward Scrolling**
   - Automatically loads more logs as user scrolls down
   - Prevents loading entire dataset at once
   - Configurable page size (default: 50 logs per page)

2. **react-virtuoso for Backward Scrolling**
   - Virtualizes DOM elements for smooth scrolling
   - Only renders visible log entries
   - Handles thousands of logs without performance degradation

### Backend Optimizations

- Efficient JSON file-based storage
- Pagination support to reduce payload size

---

## Development

### Local Development without Docker

1. **Start Backend:**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Environment Variables

#### Backend (.env)
```env
PORT=3000
NODE_ENV=development
```

#### Frontend (.env)
```env
VITE_BACKEND_URL=http://localhost:3000
```

---

## Troubleshooting

### Common Issues

1. **Port Conflicts**
   - Backend default: 3000
   - Frontend default: 5173
   - Modify docker-compose.yml ports if needed

2. **CORS Issues**
   - Ensure VITE_BACKEND_URL matches backend URL
   - Check backend CORS configuration

3. **Log File Permissions**
   - Ensure Docker has write access to logs.json
   - Check volume mounting in docker-compose.yml

### Docker Commands

```bash
# View logs
docker-compose logs backend
docker-compose logs frontend

# Rebuild specific service
docker-compose up --build backend

# Access container shell
docker-compose exec backend sh
docker-compose exec frontend sh
```

---

## API Usage Examples

### Ingest Logs

```bash
curl -X POST http://localhost:3000/logs \
  -H "Content-Type: application/json" \
  -d '{
    "level": "error",
    "message": "Database connection failed",
    "resourceId": "server-001",
    "timestamp": "2023-09-15T08:00:00Z"
  }'
```

### Query Logs

```bash
# Get all logs
curl "http://localhost:3000/logs"

# Filter by level and pagination
curl "http://localhost:3000/logs?level=error&page=1&limit=10"

# Complex filtering
curl "http://localhost:3000/logs?level=error&resourceId=server-001&timestamp_start=2023-09-15T00:00:00Z"
```

---