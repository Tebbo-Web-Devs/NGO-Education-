# Installation and Startup Checklist

## Pre-Installation
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed or Atlas account created
- [ ] Git installed
- [ ] Text editor/IDE ready

## Backend Installation
- [ ] Navigate to `server` folder
- [ ] Run `npm install`
- [ ] Create `.env` file with database credentials
- [ ] Verify MongoDB connection

## Frontend Installation
- [ ] Navigate to `client` folder
- [ ] Run `npm install`
- [ ] Verify React dependencies

## Startup Sequence

### Step 1: Start MongoDB
```bash
# Windows with local MongoDB
mongod

# Or use MongoDB Atlas (update MONGODB_URI in .env)
```

### Step 2: Start Backend
```bash
cd server
npm run dev
# Should see: "Server running on port 5000"
```

### Step 3: Start Frontend
```bash
cd client
npm start
# Should automatically open browser at http://localhost:3000
```

## Initial Setup in Application

1. Go to http://localhost:3000
2. Create accounts for:
   - Facilitator (e.g., facilitator1@school.com)
   - Supervisor (e.g., supervisor1@ngo.com)
   - Admin (create manually in DB or code)

## Test the Application

### As Facilitator:
- [ ] Submit a class report
- [ ] View submission history
- [ ] Verify data appears in database

### As Supervisor:
- [ ] Submit a visit report
- [ ] View visit history
- [ ] Verify data appears in database

### As Admin:
- [ ] View all facilitator reports
- [ ] View all supervisor visits
- [ ] Export data to CSV

## Production Deployment

### Before Deploying:
- [ ] Change JWT_SECRET
- [ ] Update MONGODB_URI
- [ ] Set NODE_ENV=production
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Set up backups

### Deployment Options:
- [ ] Heroku (Backend + Database)
- [ ] AWS (EC2 + RDS/MongoDB)
- [ ] DigitalOcean (Droplet + Managed DB)
- [ ] Azure (App Service + Cosmos DB)
- [ ] Google Cloud (App Engine + Firestore)

## Common Setup Issues

### "npm ERR! 404"
**Problem:** Package not found  
**Solution:** Delete `node_modules` and `package-lock.json`, then `npm install`

### "MongoDB connection refused"
**Problem:** MongoDB not running  
**Solution:** Start MongoDB or update connection string to Atlas

### "Cannot GET /"
**Problem:** Frontend not connected to backend  
**Solution:** Verify proxy in `client/package.json` and backend is running

### "JWT errors"
**Problem:** Token validation failed  
**Solution:** Clear localStorage, logout, and login again

## Database Backup

### MongoDB Local:
```bash
mongodump --db ngo-education --out ./backup
mongorestore --db ngo-education ./backup/ngo-education
```

### MongoDB Atlas:
- Use automatic backups (included)
- Or manual export through Atlas UI

## Performance Optimization

### Frontend:
- [ ] Enable code splitting
- [ ] Optimize images
- [ ] Use lazy loading
- [ ] Cache API responses

### Backend:
- [ ] Add database indexes
- [ ] Implement caching
- [ ] Rate limiting
- [ ] Query optimization

## Security Checklist

- [ ] Change default JWT_SECRET
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS in production
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Use parameterized queries
- [ ] Regular security audits
- [ ] User password requirements
- [ ] Data encryption at rest

## Monitoring

### Backend:
```bash
# Add to package.json
npm install pm2
pm2 start server.js
pm2 logs
```

### Frontend:
- Use Sentry for error tracking
- Google Analytics for usage

## Regular Maintenance

- [ ] Monthly: Update dependencies
- [ ] Monthly: Review logs
- [ ] Weekly: Backup database
- [ ] Daily: Monitor error logs

---

**For detailed instructions, see README.md**
