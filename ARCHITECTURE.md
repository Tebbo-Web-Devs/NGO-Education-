# Project Architecture & Structure

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    USER BROWSERS                            │
│  (Facilitators, Supervisors, Admins)                        │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   REACT FRONTEND                            │
│  - Authentication Pages                                     │
│  - Facilitator Dashboard (Class Reports)                    │
│  - Supervisor Dashboard (Visit Reports)                     │
│  - Admin Dashboard (Data View & Export)                     │
│  - Navigation & User Management                             │
└─────────────────────────────────────────────────────────────┘
                   ↓ HTTP/HTTPS REST API ↓
┌─────────────────────────────────────────────────────────────┐
│                 EXPRESS.JS SERVER                           │
│                                                              │
│  Routes:                                                    │
│  - /api/auth (register, login, get user)                   │
│  - /api/facilitators (submit & view reports)               │
│  - /api/supervisors (submit & view visits)                 │
│  - /api/submissions (admin data access)                    │
│                                                              │
│  Middleware:                                                │
│  - JWT Authentication                                      │
│  - Role-based Authorization                                │
│  - Error Handling                                           │
│  - CORS                                                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    MONGODB DATABASE                         │
│                                                              │
│  Collections:                                               │
│  - users (facilitators, supervisors, admins)               │
│  - facilitatorsubmissions (class reports)                  │
│  - supervisorvisits (visit reports)                        │
└─────────────────────────────────────────────────────────────┘
```

## Complete File Structure

```
abdul/
├── README.md                          # Main documentation
├── QUICK_START.md                     # Quick setup guide
├── SETUP_CHECKLIST.md                 # Installation checklist
├── MERN_vs_KOBOCOLLECT.md            # Comparison analysis
│
├── server/                            # Backend application
│   ├── package.json                   # Node dependencies
│   ├── .env.example                   # Environment template
│   ├── server.js                      # Express app setup
│   │
│   ├── models/                        # MongoDB schemas
│   │   ├── User.js                    # User model (Facilitator, Supervisor, Admin)
│   │   ├── FacilitatorSubmission.js   # Class report schema
│   │   └── SupervisorVisit.js         # Visit report schema
│   │
│   ├── routes/                        # API endpoints
│   │   ├── auth.js                    # Authentication routes
│   │   ├── facilitators.js            # Facilitator routes
│   │   ├── supervisors.js             # Supervisor routes
│   │   └── submissions.js             # Admin/data routes
│   │
│   └── middleware/                    # Custom middleware
│       └── auth.js                    # JWT & role authentication
│
└── client/                            # Frontend application
    ├── package.json                   # React dependencies
    ├── .env                           # Environment variables (optional)
    │
    ├── public/                        # Static files
    │   └── index.html                 # Main HTML entry
    │
    └── src/                           # React source code
        ├── App.js                     # Main app component
        ├── App.css                    # Global styles
        ├── index.js                   # React entry point
        │
        ├── services/                  # API & utilities
        │   └── api.js                 # Axios API client
        │
        ├── pages/                     # Page components
        │   ├── Auth.jsx               # Login/Register page
        │   ├── Auth.css               # Auth styles
        │   ├── FacilitatorDashboard.jsx
        │   ├── FacilitatorDashboard.css
        │   ├── SupervisorDashboard.jsx
        │   ├── SupervisorDashboard.css
        │   ├── AdminDashboard.jsx
        │   └── AdminDashboard.css
        │
        └── components/                # Reusable components (future)
            └── (to be created as needed)
```

## Data Flow

### User Registration Flow
```
User fills form
    ↓
Frontend validates
    ↓
POST /api/auth/register
    ↓
Backend hashes password & validates
    ↓
Creates user in MongoDB
    ↓
Generates JWT token
    ↓
Returns token to frontend
    ↓
Frontend stores token in localStorage
    ↓
User redirected to dashboard
```

### Facilitator Submission Flow
```
Facilitator fills class report form
    ↓
Frontend validates data
    ↓
POST /api/facilitators (with JWT token)
    ↓
Backend verifies JWT token
    ↓
Backend checks user role
    ↓
Creates FacilitatorSubmission in MongoDB
    ↓
Returns success response
    ↓
Frontend shows success message
    ↓
Form cleared for next entry
```

### Data Retrieval Flow (Admin)
```
Admin clicks "View Reports"
    ↓
Frontend sends GET /api/submissions/facilitator-submissions
    ↓
Backend verifies JWT & admin role
    ↓
Queries MongoDB for all submissions
    ↓
Populates facilitator details
    ↓
Returns array of submissions
    ↓
Frontend displays in table
    ↓
Admin can export to CSV
```

## API Endpoints Summary

### Authentication
```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login user
GET    /api/auth/me                Get current user (protected)
```

### Facilitator
```
POST   /api/facilitators           Submit class report (facilitator only)
GET    /api/facilitators/my-submissions  Get user's reports (facilitator only)
```

### Supervisor
```
POST   /api/supervisors            Submit visit report (supervisor only)
GET    /api/supervisors/my-visits  Get user's visits (supervisor only)
```

### Admin
```
GET    /api/submissions/facilitator-submissions     All reports (admin only)
GET    /api/submissions/supervisor-visits           All visits (admin only)
GET    /api/submissions/submissions-by-date         Reports by date range (admin only)
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String ('facilitator', 'supervisor', 'admin'),
  phone: String,
  location: String,
  schoolName: String,
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### FacilitatorSubmission Collection
```javascript
{
  _id: ObjectId,
  facilitatorId: ObjectId (ref: User),
  schoolName: String,
  className: String,
  classDate: Date,
  studentPresent: Number,
  studentAbsent: Number,
  topicCovered: String,
  challengesFaced: String,
  studentEngagement: String ('poor', 'average', 'good', 'excellent'),
  additionalNotes: String,
  attachmentUrl: String,
  createdAt: Date,
  updatedAt: Date
}
```

### SupervisorVisit Collection
```javascript
{
  _id: ObjectId,
  supervisorId: ObjectId (ref: User),
  facilitatorId: ObjectId (ref: User),
  schoolName: String,
  visitDate: Date,
  facilitatorPresent: Boolean,
  classOngoing: Boolean,
  facilitatorPerformance: String ('poor', 'average', 'good', 'excellent'),
  resourcesAvailable: Boolean,
  classroomCondition: String ('poor', 'average', 'good', 'excellent'),
  studentAttendanceEstimate: Number,
  supportProvided: String,
  recommendations: String,
  followUpRequired: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Technology Stack Details

### Backend
- **Express.js**: Web framework for Node.js
- **Mongoose**: MongoDB object modeling
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT implementation
- **cors**: Cross-Origin Resource Sharing
- **dotenv**: Environment variable management

### Frontend
- **React**: UI library
- **React Router**: Page navigation
- **Axios**: HTTP client
- **CSS3**: Styling

## Security Architecture

```
Request Flow:
  User → Browser → Frontend
    ↓ (includes JWT token)
  Express Server
    ↓ (verifies JWT)
  JWT Middleware
    ↓ (checks user role)
  Route Handler
    ↓ (executes business logic)
  MongoDB
    ↓ (persists data)
  Response → Browser → User
```

## Performance Considerations

### Frontend Optimization
- Lazy loading of components
- CSS minification
- Asset optimization
- Caching strategies

### Backend Optimization
- Database indexing on frequently queried fields
- Query optimization with aggregation pipeline
- Caching frequently accessed data
- Rate limiting to prevent abuse

### Scalability
- Stateless server design
- Load balancing ready
- Database replication support
- CDN-ready static files

---

For implementation details, refer to code comments and README.md
