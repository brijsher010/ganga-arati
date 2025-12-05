# 🏗️ ARCHITECTURE OVERVIEW

## System Design & Data Flow

---

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      FRONTEND (React)                        │
│                    Port: 3000                                │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Pages: Home, Gallery, Login, Dashboard, ClientLogs      ││
│  │ Components: Navbar, Footer, ContactModal, PrivateRoute  ││
│  │ State: AuthContext (manages login, user, permissions)   ││
│  └─────────────────────────────────────────────────────────┘│
└────────────┬────────────────────────────────────────────────┘
             │
             │ HTTP/HTTPS Requests
             │ (Axios with JWT token)
             ↓
┌─────────────────────────────────────────────────────────────┐
│                      BACKEND (Express)                       │
│                    Port: 5000                                │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Routes:                                                 ││
│  │  • /api/auth (Login, Register)                          ││
│  │  • /api/gallery (Photos/Videos)                         ││
│  │  • /api/contact (Contact Form)                          ││
│  │  • /api/visitors (Analytics)                            ││
│  │  • /api/admin (Admin Management)                        ││
│  │  • /api/payment (Razorpay - Phase 2)                    ││
│  │                                                         ││
│  │ Middleware:                                             ││
│  │  • JWT verification (protect)                           ││
│  │  • Role checking (authorize)                            ││
│  │  • CORS handling                                        ││
│  │  • File upload (Multer)                                 ││
│  └─────────────────────────────────────────────────────────┘│
└────────────┬────────────────────────────────────────────────┘
             │
             │ MongoDB queries
             │ (Mongoose ORM)
             ↓
┌─────────────────────────────────────────────────────────────┐
│                  DATABASE (MongoDB Atlas)                    │
│                 Cloud Database                              │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Collections:                                            ││
│  │  • users (Admin accounts)                               ││
│  │  • galleries (Photos/Videos)                            ││
│  │  • contacts (Form submissions)                          ││
│  │  • visitors (Page visit tracking)                       ││
│  │  • payments (Payment records)                           ││
│  └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘

External Services:
┌─────────────────────────────────────────────────────────────┐
│  • Gmail SMTP (Send emails)                                 │
│  • IP Geolocation API (Get visitor location)                │
│  • Razorpay (Phase 2 - Payment processing)                  │
│  • Google Drive API (Backup - Not implemented)              │
└─────────────────────────────────────────────────────────────┘
```

---

## Request-Response Flow

### Example: Admin Login

```
BROWSER:                          BACKEND:                      DATABASE:
┌──────────────────┐             ┌──────────────────┐          ┌──────────────┐
│ 1. User types    │             │                  │          │              │
│    email & pass  │             │                  │          │              │
└──────────┬───────┘             └──────────────────┘          └──────────────┘
           │
           │ 2. POST /api/auth/login
           │    {email, password}
           ├──────────────────────→ 3. Receive request
                                  │
                                  │ 4. Find user by email
                                  ├─────────────────────────→ Find user
                                  │                          ← Return user
                                  │
                                  │ 5. Compare password
                                  │    bcryptjs.compare()
                                  │
                                  │ 6. Password match?
                                  │    ├─ YES: Generate JWT
                                  │    └─ NO: Return error
           
           ← 7. Response with token & user ←
           │    {success, token, user}
           │
           │ 8. Save token to localStorage
           │
           │ 9. Save user to context
           │
           │ 10. Redirect to Dashboard
           └→
```

---

## Component Hierarchy

```
App.js (Root)
│
├── Router (React Router)
│   │
│   ├── Route "/" → Home.js
│   │               ├── Navbar.js
│   │               ├── Hero Section
│   │               ├── Event Info
│   │               └── Footer.js
│   │
│   ├── Route "/gallery" → Gallery.js
│   │                      ├── Navbar.js
│   │                      ├── Gallery Grid
│   │                      ├── Category Filter
│   │                      └── Footer.js
│   │
│   ├── Route "/login" → Login.js
│   │                    ├── Navbar.js
│   │                    ├── Login Form
│   │                    └── Footer.js
│   │
│   ├── Route "/dashboard" → PrivateRoute
│   │                         └── Dashboard.js
│   │                            ├── Navbar.js
│   │                            ├── Statistics Panel
│   │                            ├── Gallery List
│   │                            ├── Contact List
│   │                            └── Footer.js
│   │
│   └── Route "/client-logs" → ClientLogs.js
│
└── AuthProvider (Context)
    └── Manages: user, login, logout, loading
```

---

## Authentication Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    LOGIN PROCESS                                 │
└─────────────────────────────────────────────────────────────────┘

STEP 1: User Submits Form
        ┌─────────────────────────────┐
        │ Email: admin@example.com    │
        │ Password: password123       │
        └──────────┬──────────────────┘
                   │

STEP 2: Frontend Validation
        email is valid? ✓
        password length ≥ 6? ✓
        Both filled? ✓
                   │

STEP 3: Send to Backend
        POST /api/auth/login
        {email, password}
                   │
                   ↓

STEP 4: Server receives request
        Find user with email in MongoDB
        ├─ User found? ✓
        │  └─ Next step
        │
        └─ User NOT found? ✗
           └─ Return error

STEP 5: Compare Password
        bcryptjs.compare(enteredPassword, storedHash)
        ├─ Match? ✓
        │  └─ Next step
        │
        └─ No match? ✗
           └─ Return error

STEP 6: Generate JWT Token
        jwt.sign({userId}, JWT_SECRET, {expiresIn: '7d'})
        Returns: eyJhbGciOiJIUzI1NiIs...

STEP 7: Send Response
        {
          success: true,
          token: "eyJhbGciOiJIUzI1NiIs...",
          user: {id, name, email, role, permissions}
        }
        ├─ Save to localStorage
        │  ├─ localStorage['token']
        │  └─ localStorage['user']
        │
        └─ Update React state (user)

STEP 8: Redirect
        window.location = '/dashboard'

STEP 9: Dashboard Page Loads
        PrivateRoute checks:
        Is user logged in? ✓
        ├─ YES: Show Dashboard
        │
        └─ NO: Redirect to /login

```

---

## Protected Route Flow

```
User tries to access: /dashboard

PrivateRoute.js:
  │
  ├─ Check AuthContext: user === null?
  │
  ├─ YES (user is null)
  │  └─ <Navigate to="/login" replace />
  │     └─ Redirect to login page
  │
  └─ NO (user exists)
     └─ Show <Dashboard />
        └─ Load admin data

```

---

## Data Model Relationships

```
┌──────────────────┐
│      User        │
├──────────────────┤
│ _id              │
│ name             │
│ email (unique)   │
│ password (hash)  │
│ role             │◄──┐
│ permissions      │   │
│ createdAt        │   │
└──────────────────┘   │
                       │ created by
┌──────────────────┐   │
│    Gallery       │   │
├──────────────────┤   │
│ _id              │   │
│ title            │   │
│ description      │   │
│ category         │   │
│ mediaType        │   │
│ mediaUrl         │   │
│ uploadedBy ──────┼───┘
│ createdAt        │
└──────────────────┘

┌──────────────────┐
│     Contact      │
├──────────────────┤
│ _id              │
│ name             │
│ email            │
│ phone            │
│ message          │
│ status           │
│ createdAt        │
└──────────────────┘

┌──────────────────┐
│     Visitor      │
├──────────────────┤
│ _id              │
│ ipAddress        │
│ userAgent        │
│ location         │
│ visitedPage      │
│ timestamp        │
└──────────────────┘

┌──────────────────┐
│    Payment       │
├──────────────────┤
│ _id              │
│ userId ──────────┼──→ User._id
│ amount           │
│ status           │
│ razorpayId       │
│ createdAt        │
└──────────────────┘
```

---

## Authentication Middleware Flow

```
Request comes in:
  │
  ├─ Extract JWT token from headers
  │  Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
  │
  ├─ Token exists?
  │  ├─ NO: Return 401 Unauthorized
  │  │
  │  └─ YES: Verify token
  │     jwt.verify(token, JWT_SECRET)
  │
  ├─ Token valid?
  │  ├─ NO: Return 401 Unauthorized
  │  │
  │  └─ YES: Extract userId from token
  │     │
  │     └─ Find user in database
  │        req.user = foundUser
  │
  └─ Call next() → Go to route handler
```

---

## File Upload Flow

```
User selects file and uploads:
  │
  ├─ Frontend: FormData with file + info
  │
  ├─ POST /api/gallery
  │
  ├─ Multer middleware:
  │  ├─ Validate file type (image/video)
  │  ├─ Save to: server/uploads/
  │  └─ Create filename: media-<timestamp>.ext
  │
  ├─ Route handler:
  │  ├─ Create Gallery document
  │  ├─ Save: mediaUrl, title, uploadedBy, etc.
  │  └─ Save to MongoDB
  │
  └─ Return success with image URL
```

---

## Email Sending Flow

```
Contact form submitted:
  │
  ├─ POST /api/contact
  │  {name, email, phone, message}
  │
  ├─ Save to contacts collection
  │
  ├─ Call sendEmail():
  │  │
  │  ├─ Connect to Gmail SMTP
  │  │  (using EMAIL_USER & EMAIL_PASS)
  │  │
  │  ├─ Compose email:
  │  │  To: admin email
  │  │  Subject: New Contact from {name}
  │  │  Body: {name}, {email}, {phone}, {message}
  │  │
  │  └─ Send email
  │
  └─ Return success to frontend
```

---

## Session & Token Expiry

```
Token generated:
  jwt.sign({userId}, SECRET, {expiresIn: '7d'})
  │
  ├─ Token is valid for 7 days
  │
  ├─ Day 8: Token expires
  │  │
  │  ├─ User tries API request
  │  ├─ Server: Token expired
  │  ├─ Returns 401 Unauthorized
  │  │
  │  └─ Frontend redirects to login
  │     User must login again
```

---

## Error Handling Flow

```
Any API Error:
  │
  ├─ Try-Catch in route handler
  │
  ├─ Error caught:
  │  ├─ Log error to server/logs/app.log
  │  ├─ Check error type
  │  │
  │  ├─ Validation error?
  │  │  └─ Return 400 Bad Request
  │  │
  │  ├─ Not found?
  │  │  └─ Return 404 Not Found
  │  │
  │  ├─ Permission denied?
  │  │  └─ Return 403 Forbidden
  │  │
  │  └─ Server error?
  │     └─ Return 500 Internal Server Error
  │
  └─ Return error response
     {success: false, message: error message}
```

---

## Database Query Examples

### Find all gallery items
```javascript
Gallery.find()
  .populate('uploadedBy', 'name email')
  .sort({createdAt: -1})
```

### Find admin by email
```javascript
User.findOne({email: 'admin@example.com'})
  .select('+password')  // Include password (hidden by default)
```

### Find new contacts
```javascript
Contact.find({status: 'new'})
  .sort({createdAt: -1})
  .limit(5)  // Last 5 contacts
```

### Count visitors today
```javascript
Visitor.countDocuments({
  timestamp: {
    $gte: new Date(new Date().setHours(0,0,0,0)),
    $lt: new Date(new Date().setHours(23,59,59,999))
  }
})
```

---

## Environment Variables Impact

```
NODE_ENV
  ├─ development: Detailed logs, no HTTPS required
  └─ production: Minimal logs, HTTPS required

JWT_SECRET
  ├─ Used to sign and verify tokens
  └─ MUST be long and complex

JWT_EXPIRE
  ├─ Token lifetime (7d = 7 days)
  └─ After expiry: user must login again

MONGODB_URI
  ├─ Database connection string
  └─ Must include username:password

EMAIL_* settings
  ├─ Connect to Gmail for sending emails
  └─ Use app-specific password, not regular password
```

---

**This architecture supports scalability and clean separation of concerns!** 🎯

