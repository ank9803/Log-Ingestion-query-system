# Log Ingestion and Querying System

This project is a full-stack logging tool built with **Node.js (Express)** for the backend and **React** for the frontend. It allows ingestion of log entries via a REST API and provides a UI to search, filter, and view logs in real time.

---

## Project Structure

```
project-root/
│
├── backend/                # Node.js + Express backend
│   ├── package.json
│   ├── server.js
│   └── ...                 # other backend files
│
├── frontend/               # React frontend
│   ├── package.json
│   ├── src/
│   └── ...                 # other frontend files
│
└── README.md
```

---

## Backend Setup

**Technologies:** Node.js, Express.js  
**Persistence:** Single JSON file database (`logs.json`)  

### Install Dependencies
```bash
cd backend
npm install
```

### Run Server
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

**Response:**
- `200 OK` → Array of matching logs in reverse-chronological order
- `500 Internal Server Error` → Server failure

---

## Frontend Setup

**Technologies:** React, Hooks (useState, useEffect)

### Install Dependencies
```bash
cd frontend
npm install
```

### Run Frontend
```bash
npm run dev
```

### Features

- Filter logs by message, level, resourceId, and timestamp range
- Combine multiple filters
- Dynamic updating of log view as filters change
- Visual distinction of log levels: error=red, warn=yellow, info=blue/grey

---

## Environment Configuration

### Backend Environment Variables

Create `backend/.env`:
```env
PORT=3000
```
