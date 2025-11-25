# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "facilitator",
  "phone": "1234567890",
  "location": "District Name",
  "schoolName": "School Name"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "facilitator"
  }
}
```

---

### Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "facilitator"
  }
}
```

**Error Response (401):**
```json
{
  "message": "Invalid credentials"
}
```

---

### Get Current User
**GET** `/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "facilitator",
    "phone": "1234567890",
    "location": "District Name",
    "schoolName": "School Name",
    "isActive": true
  }
}
```

---

## Facilitator Endpoints

### Submit Class Report
**POST** `/facilitators`

**Authentication:** Required (facilitator role)

**Request Body:**
```json
{
  "schoolName": "Central Primary School",
  "className": "Form 1A",
  "classDate": "2024-11-25",
  "studentPresent": 35,
  "studentAbsent": 5,
  "topicCovered": "Introduction to algebra and basic equations",
  "challengesFaced": "Some students struggled with variables concept",
  "studentEngagement": "good",
  "additionalNotes": "Will revisit topic next week"
}
```

**Response (201):**
```json
{
  "success": true,
  "submission": {
    "id": "507f1f77bcf86cd799439012",
    "facilitatorId": "507f1f77bcf86cd799439011",
    "schoolName": "Central Primary School",
    "className": "Form 1A",
    "classDate": "2024-11-25T00:00:00.000Z",
    "studentPresent": 35,
    "studentAbsent": 5,
    "topicCovered": "Introduction to algebra and basic equations",
    "challengesFaced": "Some students struggled with variables concept",
    "studentEngagement": "good",
    "additionalNotes": "Will revisit topic next week",
    "createdAt": "2024-11-25T10:30:00.000Z",
    "updatedAt": "2024-11-25T10:30:00.000Z"
  }
}
```

---

### Get Facilitator's Submissions
**GET** `/facilitators/my-submissions`

**Authentication:** Required (facilitator role)

**Query Parameters:** None

**Response (200):**
```json
{
  "success": true,
  "submissions": [
    {
      "id": "507f1f77bcf86cd799439012",
      "schoolName": "Central Primary School",
      "className": "Form 1A",
      "classDate": "2024-11-25T00:00:00.000Z",
      "studentPresent": 35,
      "studentAbsent": 5,
      "studentEngagement": "good",
      "createdAt": "2024-11-25T10:30:00.000Z"
    }
  ]
}
```

---

## Supervisor Endpoints

### Submit Facility Visit Report
**POST** `/supervisors`

**Authentication:** Required (supervisor role)

**Request Body:**
```json
{
  "facilitatorId": "507f1f77bcf86cd799439011",
  "schoolName": "Central Primary School",
  "visitDate": "2024-11-25",
  "facilitatorPresent": true,
  "classOngoing": true,
  "facilitatorPerformance": "good",
  "resourcesAvailable": true,
  "classroomCondition": "good",
  "studentAttendanceEstimate": 38,
  "supportProvided": "Provided teaching materials and guidance",
  "recommendations": "Continue with current methodology",
  "followUpRequired": false
}
```

**Response (201):**
```json
{
  "success": true,
  "visitReport": {
    "id": "507f1f77bcf86cd799439013",
    "supervisorId": "507f1f77bcf86cd799439010",
    "facilitatorId": "507f1f77bcf86cd799439011",
    "schoolName": "Central Primary School",
    "visitDate": "2024-11-25T00:00:00.000Z",
    "facilitatorPresent": true,
    "classOngoing": true,
    "facilitatorPerformance": "good",
    "resourcesAvailable": true,
    "classroomCondition": "good",
    "studentAttendanceEstimate": 38,
    "supportProvided": "Provided teaching materials and guidance",
    "recommendations": "Continue with current methodology",
    "followUpRequired": false,
    "createdAt": "2024-11-25T11:00:00.000Z"
  }
}
```

---

### Get Supervisor's Visits
**GET** `/supervisors/my-visits`

**Authentication:** Required (supervisor role)

**Response (200):**
```json
{
  "success": true,
  "visits": [
    {
      "id": "507f1f77bcf86cd799439013",
      "facilitatorId": {
        "id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "schoolName": "Central Primary School",
      "visitDate": "2024-11-25T00:00:00.000Z",
      "facilitatorPresent": true,
      "facilitatorPerformance": "good",
      "followUpRequired": false,
      "createdAt": "2024-11-25T11:00:00.000Z"
    }
  ]
}
```

---

## Admin Endpoints

### Get All Facilitator Submissions
**GET** `/submissions/facilitator-submissions`

**Authentication:** Required (admin role only)

**Response (200):**
```json
{
  "success": true,
  "submissions": [
    {
      "id": "507f1f77bcf86cd799439012",
      "facilitatorId": {
        "id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com",
        "schoolName": "Central Primary School"
      },
      "schoolName": "Central Primary School",
      "className": "Form 1A",
      "classDate": "2024-11-25T00:00:00.000Z",
      "studentPresent": 35,
      "studentAbsent": 5,
      "topicCovered": "Introduction to algebra",
      "studentEngagement": "good",
      "createdAt": "2024-11-25T10:30:00.000Z"
    }
  ]
}
```

---

### Get All Supervisor Visits
**GET** `/submissions/supervisor-visits`

**Authentication:** Required (admin role only)

**Response (200):**
```json
{
  "success": true,
  "visits": [
    {
      "id": "507f1f77bcf86cd799439013",
      "supervisorId": {
        "id": "507f1f77bcf86cd799439010",
        "name": "Jane Smith",
        "email": "jane@example.com"
      },
      "facilitatorId": {
        "id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com",
        "schoolName": "Central Primary School"
      },
      "schoolName": "Central Primary School",
      "visitDate": "2024-11-25T00:00:00.000Z",
      "facilitatorPresent": true,
      "facilitatorPerformance": "good",
      "resourcesAvailable": true,
      "followUpRequired": false,
      "createdAt": "2024-11-25T11:00:00.000Z"
    }
  ]
}
```

---

### Get Submissions by Date Range
**GET** `/submissions/submissions-by-date`

**Authentication:** Required (admin role only)

**Query Parameters:**
- `startDate` (required): Start date (YYYY-MM-DD)
- `endDate` (required): End date (YYYY-MM-DD)

**Example:**
```
GET /submissions/submissions-by-date?startDate=2024-11-01&endDate=2024-11-30
```

**Response (200):**
```json
{
  "success": true,
  "submissions": [
    {
      "id": "507f1f77bcf86cd799439012",
      "facilitatorId": {
        "id": "507f1f77bcf86cd799439011",
        "name": "John Doe",
        "email": "john@example.com",
        "schoolName": "Central Primary School"
      },
      "schoolName": "Central Primary School",
      "classDate": "2024-11-25T00:00:00.000Z",
      "studentPresent": 35,
      "studentAbsent": 5,
      "createdAt": "2024-11-25T10:30:00.000Z"
    }
  ]
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Please provide all required fields"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized to access this route"
}
```

### 403 Forbidden
```json
{
  "message": "User role is not authorized to access this route"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error occurred"
}
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Server-side issue |

---

## Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "facilitator",
    "phone": "1234567890",
    "location": "District",
    "schoolName": "School"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Submit Facilitator Report (replace TOKEN)
```bash
curl -X POST http://localhost:5000/api/facilitators \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "schoolName": "Central Primary School",
    "className": "Form 1A",
    "classDate": "2024-11-25",
    "studentPresent": 35,
    "studentAbsent": 5,
    "topicCovered": "Algebra basics",
    "studentEngagement": "good"
  }'
```

---

## Rate Limiting (Future)
Consider implementing rate limiting:
```
- 100 requests per 15 minutes per IP
- 1000 requests per hour per authenticated user
```

---

For more information, see the main README.md file.
