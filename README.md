# NGO Education Data Collection Platform - MERN Stack

A complete web-based platform for NGO education sector to manage facilitator and supervisor data collection, replacing traditional KoboCollect forms.

## Features

✅ **User Authentication**
- Registration and login for facilitators, supervisors, and admins
- JWT-based secure authentication
- Role-based access control

✅ **Facilitator Portal**
- Submit class reports with attendance, topics, and engagement levels
- View personal submission history
- Track class activities

✅ **Supervisor Portal**
- Record facility visit reports
- Monitor facilitator performance
- Track classroom conditions and resources
- Provide support and recommendations

✅ **Admin Dashboard**
- View all facilitator reports and supervisor visits
- Export data to CSV format
- Generate reports based on date ranges
- Monitor data quality

## Technology Stack

**Backend:**
- Node.js with Express.js
- MongoDB for data storage
- JWT for authentication
- bcryptjs for password hashing

**Frontend:**
- React 18
- React Router for navigation
- Axios for API calls
- CSS3 for styling

## Project Structure

```
abdul/
├── server/                 # Backend (Express + MongoDB)
│   ├── models/            # MongoDB schemas
│   ├── routes/            # API endpoints
│   ├── middleware/        # Auth middleware
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── .env.example       # Environment variables template
└── client/                # Frontend (React)
    ├── src/
    │   ├── pages/         # Page components
    │   ├── components/    # Reusable components
    │   ├── services/      # API service
    │   ├── App.js         # Main app component
    │   └── index.js       # React entry point
    ├── public/            # Static files
    └── package.json       # Frontend dependencies
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

## Installation & Setup

### 1. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ngo-education
JWT_SECRET=your_secure_jwt_secret_key_here
NODE_ENV=development
```

### 2. Frontend Setup

```bash
cd client
npm install
```

### 3. Start MongoDB

Make sure MongoDB is running:
```bash
# On Windows (if installed locally)
mongod

# Or use MongoDB Atlas (cloud) connection string in .env
```

## Running the Application

### Start Backend Server

```bash
cd server
npm start
# or for development with auto-reload:
npm run dev
```

Backend will run on: `http://localhost:5000`

### Start Frontend Development Server

In another terminal:
```bash
cd client
npm start
```

Frontend will run on: `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user (protected)

### Facilitator Routes
- `POST /api/facilitators` - Submit class report
- `GET /api/facilitators/my-submissions` - Get facilitator's reports

### Supervisor Routes
- `POST /api/supervisors` - Submit visit report
- `GET /api/supervisors/my-visits` - Get supervisor's visits

### Admin Routes
- `GET /api/submissions/facilitator-submissions` - All facilitator reports
- `GET /api/submissions/supervisor-visits` - All supervisor visits
- `GET /api/submissions/submissions-by-date` - Reports by date range

## User Roles

### Facilitator
- Register/login with role "facilitator"
- Submit class reports
- View personal submission history

### Supervisor
- Register/login with role "supervisor"
- Record facility visit reports
- View personal visits

### Admin
- Access admin dashboard
- View all submissions and visits
- Export data to CSV
- Must be created manually in the database

## Creating an Admin User

### Option 1: Register as Admin (For Development)
Modify the role to "admin" in the registration form code temporarily.

### Option 2: Directly in Database
```javascript
// Using MongoDB CLI or Compass
db.users.insertOne({
  name: "Admin User",
  email: "admin@ngo.com",
  password: bcrypt_hashed_password,
  role: "admin",
  isActive: true,
  createdAt: new Date(),
  updatedAt: new Date()
})
```

## Environment Variables

**Backend (.env)**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ngo-education
JWT_SECRET=change_this_to_a_strong_secret_key
NODE_ENV=development
```

For production, use:
- Secure JWT_SECRET
- Production MongoDB URI (e.g., MongoDB Atlas)
- NODE_ENV=production

## Database Models

### User
- name, email, password, role, phone, location, schoolName

### FacilitatorSubmission
- facilitatorId, schoolName, className, classDate
- studentPresent, studentAbsent, topicCovered
- challengesFaced, studentEngagement, additionalNotes

### SupervisorVisit
- supervisorId, facilitatorId, schoolName, visitDate
- facilitatorPresent, classOngoing, facilitatorPerformance
- resourcesAvailable, classroomCondition, studentAttendanceEstimate
- supportProvided, recommendations, followUpRequired

## Features to Add (Future)

- [ ] Email notifications on form submissions
- [ ] Data visualization and analytics
- [ ] Advanced filtering and search
- [ ] Mobile app for easier data entry
- [ ] Offline mode for data collection
- [ ] File uploads for reports
- [ ] PDF export functionality
- [ ] Real-time notifications
- [ ] User management interface
- [ ] Data validation rules

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env file
- For Atlas: verify IP whitelist and credentials

### CORS Error
- Ensure frontend proxy points to backend: `"proxy": "http://localhost:5000"` in client/package.json

### Token Issues
- Clear localStorage and login again
- Check JWT_SECRET is consistent between sessions

## Security Notes

- Change JWT_SECRET in production
- Use HTTPS in production
- Implement rate limiting for API
- Validate all inputs on server
- Use environment variables for sensitive data
- Consider adding email verification
- Implement password reset functionality

## Support & Contributions

For issues or suggestions, contact the development team.

---

**Happy Data Collection! 🎉**
