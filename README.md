# DecodeLabs Internship Project 4 - Frontend & Backend API Integration

## Overview

This project demonstrates communication between a frontend application and a backend REST API using JavaScript Fetch API.

The application allows users to:

- Retrieve intern records from a backend API
- Add new interns through a web interface
- Handle asynchronous operations
- Display loading indicators
- Handle server and network errors gracefully
- Work with CORS-enabled API communication

The project is divided into two parts:

1. Backend (Node.js + Express)
2. Frontend (HTML, CSS, JavaScript)

---

## Features

### Frontend

- Dynamic data fetching using Fetch API
- Add new interns through a form
- Loading spinner while requests are processing
- Error banner for failed requests
- Automatic UI updates after successful submissions
- Modern asynchronous JavaScript using async/await

### Backend

- REST API with Express.js
- CORS configuration
- GET endpoint for retrieving interns
- POST endpoint for creating interns
- Request validation
- Simulated network latency
- Simulated server failures for testing error handling

---

## Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript (ES6+)
- Fetch API

### Backend

- Node.js
- Express.js
- CORS

---

## Project Structure

```text
DecodeLabs-Internship-project-4/
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── backend/
│   ├── package.json
│   └── server.js
│
└── README.md
```

---

## How It Works

The frontend sends HTTP requests to the backend API.

```text
Frontend
    │
    │ Fetch API Requests
    ▼
Backend API
    │
    ▼
In-Memory Data Store
```

---

# Backend Setup

## Navigate to Backend Folder

```bash
cd backend
```

## Install Dependencies

```bash
npm install
```

## Start Server

```bash
npm start
```

Server runs on:

```text
http://localhost:5000
```

Console Output:

```text
[Cognitive Vault Active]: Server running securely on http://localhost:5000
```

---

# Frontend Setup

Open the frontend using Live Server or another local development server.

Example:

```text
http://127.0.0.1:5500
```

The backend is configured to allow requests from:

```javascript
http://127.0.0.1:5500
```

---

# API Documentation

## Base URL

```text
http://localhost:5000/api/v1
```

---

## Get All Interns

### Request

```http
GET /api/v1/interns
```

### Response

```json
[
  {
    "id": 1,
    "name": "Alex Mercer",
    "role": "Frontend Intern"
  },
  {
    "id": 2,
    "name": "Zoe Lin",
    "role": "Backend Intern"
  }
]
```

### Status Codes

| Code | Description |
|--------|-------------|
| 200 | Success |
| 500 | Internal Server Error |

---

## Create New Intern

### Request

```http
POST /api/v1/interns
```

### Headers

```json
{
  "Content-Type": "application/json"
}
```

### Body

```json
{
  "name": "Youssef",
  "role": "Full Stack Intern"
}
```

### Success Response

```json
{
  "id": 4,
  "name": "Youssef",
  "role": "Full Stack Intern"
}
```

### Validation Error

```json
{
  "message": "Bad Request: Name and Role parameters are required."
}
```

### Status Codes

| Code | Description |
|--------|-------------|
| 201 | Created |
| 400 | Validation Error |
| 500 | Internal Server Error |

---

# Error Handling

The application demonstrates several real-world scenarios:

### Network Failures

```javascript
catch(error)
```

Handles:

- Backend unavailable
- Connection issues
- Invalid responses

### Validation Errors

```javascript
if (!name || !role)
```

Returns:

```http
400 Bad Request
```

### Simulated Server Errors

The API intentionally generates random failures:

```javascript
if (Math.random() < 0.1)
```

This helps test frontend error handling and user feedback mechanisms.

---

# Async Operations

The backend intentionally delays responses:

### GET Requests

```javascript
await delay(1000);
```

### POST Requests

```javascript
await delay(800);
```

Purpose:

- Simulate real-world API latency
- Demonstrate loading states
- Practice asynchronous programming

---

# Learning Objectives

This project demonstrates:

- Frontend-backend communication
- REST API consumption
- Fetch API usage
- Async/Await programming
- JSON data exchange
- CORS configuration
- Form handling
- Error handling
- Loading state management
- Express.js fundamentals

---

# Future Improvements

- MongoDB integration
- Persistent database storage
- Edit intern information
- Delete intern records
- User authentication
- JWT authorization
- Search and filtering
- Responsive mobile design
- Deployment to Render or Railway

---

# Author

**Youssef**

DecodeLabs Internship Program

Project 4 – Frontend & Backend API Integration