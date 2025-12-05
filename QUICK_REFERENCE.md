# 🚀 QUICK START GUIDE

## 📌 One-Page Reference for Developers

---

## What Does This Project Do?

**Ganga Aarti Events** = Website to manage religious events (photos, contacts, visitors)

**Users:**
- **Visitors** - View photos, submit contact form
- **Admin** - Upload photos, see contacts, view visitor stats
- **Super Admin** - Create admin accounts, manage everything

---

## Quick Commands

```bash
# Install everything
npm run install-all

# Start both server & client
npm run dev

# Start only backend
cd server && npm start

# Start only frontend
cd client && npm start

# Create super admin
cd server && node scripts/createSuperAdmin.js
```

---

## File Locations Quick Map

| What | Where |
|------|-------|
| Login page | `client/src/pages/Login.js` |
| Dashboard | `client/src/pages/Dashboard.js` |
| Gallery page | `client/src/pages/Gallery.js` |
| Login API | `server/routes/auth.js` |
| Gallery API | `server/routes/gallery.js` |
| Admin management | `server/routes/admin.js` |
| User database schema | `server/models/User.js` |
| Admin auth middleware | `server/middleware/auth.js` |
| JWT token generation | `server/utils/generateToken.js` |
| Email sending | `server/utils/sendEmail.js` |
| API client (frontend) | `client/src/utils/api.js` |
| Auth context (state) | `client/src/context/AuthContext.js` |
| Debug logs viewer | `client/src/pages/ClientLogs.js` |
| Server logs | `server/logs/app.log` |
| Browser logs | localStorage `app_logs` |

---

## Database Collections

```javascript
// Users (Admins)
db.users.find()
// Returns: name, email, password (hashed), role, permissions

// Gallery (Photos/Videos)
db.galleries.find()
// Returns: title, description, mediaUrl, uploadedBy, createdAt

// Contacts (Form submissions)
db.contacts.find()
// Returns: name, email, phone, message, status

// Visitors (Analytics)
db.visitors.find()
// Returns: ipAddress, location, userAgent, timestamp

// Payments (Phase 2 - Not active)
db.payments.find()
// Returns: amount, status, razorpayId, userId
```

---

## Environment Variables

**File location:** `server/.env`

```env
PORT=5000
MONGODB_URI=<your_mongodb_connection>
JWT_SECRET=<your_secret_key>
EMAIL_USER=<gmail_address>
EMAIL_PASS=<gmail_app_password>
JWT_EXPIRE=7d
```

---

## API Endpoints Cheat Sheet

### Public Endpoints (No login needed)
```
GET  /api/gallery              → Get all photos/videos
POST /api/contact              → Submit contact form
POST /api/auth/login           → Login
POST /api/auth/register        → Register
POST /api/visitors             → Track page visit
```

### Protected Endpoints (Login required)
```
GET  /api/auth/me              → Get current user
POST /api/gallery              → Upload photo (Admin)
PUT  /api/gallery/:id          → Edit photo (Admin)
DELETE /api/gallery/:id        → Delete photo (Admin)
GET  /api/contact              → See contacts (Admin)
```

### Super Admin Only
```
GET    /api/admin/users        → See all admins
POST   /api/admin/users        → Create new admin
PUT    /api/admin/users/:id    → Edit admin
DELETE /api/admin/users/:id    → Delete admin
GET    /api/admin/dashboard    → Dashboard stats
```

---

## How Password Works

```
1. User enters: "myPassword123"

2. Admin creation or login:
   → bcryptjs.hash("myPassword123") 
   → Produces: "$2a$10$xxxxx..." (hash)

3. Login verification:
   → bcryptjs.compare("myPassword123", "$2a$10$xxxxx...")
   → Returns: true (match!) or false (no match)

4. Stored in database: "$2a$10$xxxxx..." (NEVER plain text!)
```

**Important:** Never hash twice! Let the model's pre-save hook handle it.

---

## Common Errors & Fixes

| Error | Solution |
|-------|----------|
| "Cannot connect to MongoDB" | Check MONGODB_URI, whitelist IP in Atlas |
| "Email not sending" | Use app password from Gmail, not regular password |
| "Login fails after admin creation" | Check if password was double-hashed |
| "CORS error in console" | Check server CORS settings |
| "Cannot find module..." | Run `npm install` |
| "Port 5000 already in use" | Change PORT in .env or kill process |

---

## Debugging Tips

### View Server Logs
```bash
# See logs in real-time
tail -f server/logs/app.log

# Or access via API
curl http://localhost:5000/api/logs
```

### View Client/Browser Logs
1. Open http://localhost:3000/client-logs
2. Or in browser console:
```javascript
JSON.parse(localStorage.getItem('app_logs')).forEach(log => console.log(log))
```

### Check Database
```bash
# Connect to MongoDB Atlas
mongosh "mongodb+srv://..."

# View collections
show collections

# Find users
db.users.find()

# Find gallery items
db.galleries.find()
```

---

## Project Workflow

### For Super Admin:
1. Login with super admin credentials
2. Go to Dashboard
3. See "Create Admin" button
4. Fill: Name, Email, Password, Permissions
5. New admin can now login with email/password

### For Admin:
1. Login with admin email/password
2. Go to Dashboard
3. Upload gallery items
4. View contacts
5. See visitor statistics

### For Visitors:
1. Visit website
2. Browse gallery
3. Submit contact form
4. Check email for confirmation

---

## Important Recent Fixes

### ✅ Fixed: Admin Can't Login
**Issue:** Password was hashed twice  
**Fix:** Removed manual hashing in admin.js, let pre-save hook handle it  
**File:** `server/routes/admin.js` line 73-80

### ✅ Fixed: Console Logs Clearing
**Issue:** Browser logs disappeared on page refresh  
**Fix:** Added localStorage persistence  
**Files:** `client/src/utils/clientLogger.js`, `client/src/pages/ClientLogs.js`

### ✅ Fixed: Page Reload After Login
**Issue:** Unnecessary token verification caused reload  
**Fix:** Skip verification when user just logged in  
**File:** `client/src/context/AuthContext.js`

---

## Technology Versions

```json
{
  "node": "14+",
  "npm": "6+",
  "react": "18.x",
  "express": "4.x",
  "mongoose": "5.x or 6.x",
  "mongodb": "4.0+",
  "bcryptjs": "2.4.x",
  "jsonwebtoken": "8.x"
}
```

---

## File Size Reference

```
Frontend bundle: ~500KB (React + libraries)
Backend code: ~100KB (Node modules: much larger)
Database: Flexible (starts small, grows with data)
Uploaded files: In server/uploads folder
```

---

## Security Best Practices

✅ **Do:**
- Hash passwords before storing
- Use JWT for authentication
- Validate all user inputs
- Check user roles before allowing actions
- Use HTTPS in production
- Keep .env file secret (add to .gitignore)

❌ **Don't:**
- Store plain text passwords
- Trust client-side validation only
- Expose API keys in code
- Allow direct database access
- Log sensitive information
- Commit .env file to Git

---

## Next Steps / Future Enhancements

- [ ] Payment integration (Razorpay) - Phase 2
- [ ] Google Drive integration for backup
- [ ] Email notifications for new contacts
- [ ] SMS notifications
- [ ] Mobile app (React Native)
- [ ] Admin analytics dashboard (charts/graphs)
- [ ] Automated email replies to contacts
- [ ] Event booking system
- [ ] User reviews/ratings
- [ ] Admin mobile app

---

## Getting Help

1. **Check error logs:** `server/logs/app.log`
2. **Check browser logs:** Open DevTools (F12)
3. **Check client logs:** Visit http://localhost:3000/client-logs
4. **Read main documentation:** See DOCUMENTATION.md
5. **Check GitHub issues:** Look for similar problems

---

## Production Deployment

Before deploying:
- [ ] Set NODE_ENV=production
- [ ] Use production MongoDB URI
- [ ] Use strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Setup proper email provider
- [ ] Enable CORS for production domain
- [ ] Setup monitoring/logging
- [ ] Backup database regularly

---

**Keep this guide handy for quick reference!** 📌

