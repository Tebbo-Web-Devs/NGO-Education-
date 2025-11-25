# Quick Start Guide

## Fastest Way to Get Running

### 1. Setup Backend
```bash
cd server
npm install
```

Create `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ngo-education
JWT_SECRET=dev-secret-key-change-in-production
NODE_ENV=development
```

### 2. Setup Frontend
```bash
cd client
npm install
```

### 3. Start Services

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

## Test Accounts

### Facilitator
- Email: `facilitator@example.com`
- Password: `password123`
- Role: facilitator

### Supervisor
- Email: `supervisor@example.com`
- Password: `password123`
- Role: supervisor

## Create Test Account
1. Go to http://localhost:3000/login
2. Click "Register"
3. Fill in details and select role
4. Submit to create account

## Access Points
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` in both server and client |
| "MongoDB connection error" | Start MongoDB or update MONGODB_URI in .env |
| "Port already in use" | Change PORT in .env or kill existing process |
| "CORS error" | Ensure backend is running and proxy is set |

## Next Steps
1. Create test accounts for facilitators and supervisors
2. Submit a facilitator report
3. Submit a supervisor visit report
4. Login as admin to view all data
5. Export data as CSV

---

**Backend:** Node.js + Express + MongoDB  
**Frontend:** React + Axios  
**Time to Deploy:** ~10 minutes
