# 📚 GANGA AARTI EVENTS - COMPLETE PROJECT DOCUMENTATION

> A Complete MERN Stack Web Application for Managing Religious & Cultural Events

---

## 📖 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Database Models](#database-models)
5. [Backend API Routes](#backend-api-routes)
6. [Frontend Pages & Components](#frontend-pages--components)
7. [Authentication System](#authentication-system)
8. [How to Setup & Run](#how-to-setup--run)
9. [Important Fixes & Issues](#important-fixes--issues)
10. [File-by-File Explanation](#file-by-file-explanation)

---

## 🎯 Project Overview

### What is Ganga Aarti Events?

Ganga Aarti Events is a **web application** for managing religious and cultural events. It helps:

- **Super Admin** → Manage admins, view analytics, and control the entire system
- **Admin** → Manage gallery (photos/videos), handle contact forms, view visitor stats
- **Visitors** → View gallery, contact organizers, attend events

### Main Features

✅ **User Authentication** - Login/Register with email and password  
✅ **Role-Based Access** - Super Admin and Admin roles with different permissions  
✅ **Gallery Management** - Upload and manage photos/videos for events  
✅ **Contact Form** - Visitors can contact organizers (emails sent automatically)  
✅ **Visitor Tracking** - Track who visits the website (location, device info)  
✅ **Admin Dashboard** - View statistics (total users, gallery items, contacts, visitors)  
✅ **Multilingual Support** - English and Hindi languages  
✅ **Responsive Design** - Works on desktop, tablet, and mobile  

---

## 🛠 Tech Stack

### Frontend (Client)
```
React.js         - UI library
React Router     - Navigation between pages
Bootstrap 5      - CSS styling
Axios            - API calls to backend
i18next          - Multilingual support
React Helmet     - Manage page titles/meta
```

### Backend (Server)
```
Node.js          - JavaScript runtime
Express.js       - Web framework
MongoDB          - NoSQL database
Mongoose         - MongoDB ORM
JWT              - Authentication tokens
bcryptjs         - Password hashing
Nodemailer       - Send emails
Multer           - File upload handling
```

### Tools & Services
```
MongoDB Atlas    - Cloud database
Gmail SMTP       - Email service
Git              - Version control
npm              - Package manager
```

---

## 📁 Project Structure

```
ganga_arti/
│
├── client/                              # React Frontend
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/                  # Reusable components
│   │   │   ├── Navbar.js               # Top navigation bar
│   │   │   ├── Footer.js               # Bottom footer
│   │   │   ├── ContactModal.js         # Contact form modal
│   │   │   └── PrivateRoute.js         # Protected routes
│   │   ├── context/
│   │   │   └── AuthContext.js          # Auth state management
│   │   ├── pages/                       # Page components
│   │   │   ├── Home.js                 # Homepage
│   │   │   ├── Gallery.js              # Gallery page
│   │   │   ├── Login.js                # Login page
│   │   │   ├── Dashboard.js            # Admin dashboard
│   │   │   ├── ClientLogs.js           # Debug logs viewer
│   │   ├── utils/
│   │   │   ├── api.js                  # Axios API instance
│   │   │   └── clientLogger.js         # Browser logging
│   │   ├── i18n.js                     # Language config
│   │   ├── App.js                      # Main app component
│   │   ├── index.js                    # React entry point
│   │   ├── index.css
│   │   └── App.css
│   └── package.json
│
├── server/                              # Express Backend
│   ├── models/                          # Database schemas
│   │   ├── User.js                     # User model (Admins)
│   │   ├── Gallery.js                  # Gallery items (photos/videos)
│   │   ├── Contact.js                  # Contact form submissions
│   │   ├── Visitor.js                  # Visitor tracking
│   │   └── Payment.js                  # Payment records (Phase 2)
│   ├── routes/                          # API endpoints
│   │   ├── auth.js                     # Login/Register endpoints
│   │   ├── admin.js                    # Super Admin operations
│   │   ├── gallery.js                  # Gallery CRUD operations
│   │   ├── contact.js                  # Contact form handling
│   │   ├── visitors.js                 # Visitor tracking
│   │   └── payment.js                  # Payment endpoints
│   ├── middleware/
│   │   └── auth.js                     # JWT verification & role checking
│   ├── utils/
│   │   ├── logger.js                   # Server-side logging
│   │   ├── generateToken.js            # JWT token generation
│   │   ├── sendEmail.js                # Email sending (Nodemailer)
│   │   ├── getLocationFromIP.js        # Get user location from IP
│   │   ├── parseUserAgent.js           # Parse browser/device info
│   │   └── googleDrive.js              # Google Drive API (placeholder)
│   ├── scripts/
│   │   ├── createSuperAdmin.js         # Script to create super admin
│   │   └── createAdminQuick.js         # Quick admin creation
│   ├── uploads/                         # Uploaded media files
│   │   └── media-*.jpeg                # Gallery images
│   ├── logs/
│   │   └── app.log                     # Server logs
│   ├── index.js                        # Server entry point
│   └── package.json
│
├── package.json                         # Root package config
├── README.md                            # Basic readme
├── SETUP.md                             # Setup instructions
└── .gitignore                           # Git ignore rules
```

---

## 🗄️ Database Models

### 1️⃣ User Model (Admins)

**Location:** `server/models/User.js`

**What it stores:**
```javascript
{
  name: "Admin Name",
  email: "admin@example.com",
  password: "hashed_password",        // Never stored as plain text
  role: "admin" or "superadmin",      // User role
  permissions: {                       // What they can do
    gallery: { create, read, update, delete },
    users: { create, read, update, delete },
    visitors: { read }
  },
  createdAt: "2025-12-06"
}
```

**Important:** Passwords are hashed using bcryptjs before storage.

---

### 2️⃣ Gallery Model

**Location:** `server/models/Gallery.js`

**What it stores:**
```javascript
{
  title: "Diwali Celebration 2024",
  description: "Beautiful Ganga Aarti photos",
  category: "ganga-aarti" or "wedding" or "birthday",
  mediaType: "image" or "video",
  mediaUrl: "/uploads/media-1234567890.jpeg",
  uploadedBy: ObjectId(User),         // Which admin uploaded
  createdAt: "2025-12-06"
}
```

---

### 3️⃣ Contact Model

**Location:** `server/models/Contact.js`

**What it stores:**
```javascript
{
  name: "Visitor Name",
  email: "visitor@example.com",
  phone: "+91-9876543210",
  message: "I want to attend the event",
  status: "new" or "replied",         // Has it been replied?
  createdAt: "2025-12-06"
}
```

---

### 4️⃣ Visitor Model

**Location:** `server/models/Visitor.js`

**What it stores:**
```javascript
{
  ipAddress: "192.168.1.1",
  userAgent: "Chrome on Windows",
  location: {
    country: "India",
    region: "UP",
    city: "Varanasi"
  },
  visitedPage: "/",
  timestamp: "2025-12-06"
}
```

---

## 🔗 Backend API Routes

### Authentication Routes

**File:** `server/routes/auth.js`

```
POST   /api/auth/register
       → Create new admin account
       Input: { name, email, password }
       Output: { success, token, user }

POST   /api/auth/login
       → Login with email and password
       Input: { email, password }
       Output: { success, token, user }

GET    /api/auth/me
       → Get current logged-in user info
       Requires: JWT token
       Output: { success, user }
```

---

### Gallery Routes

**File:** `server/routes/gallery.js`

```
GET    /api/gallery
       → Get all gallery items
       Output: { success, data: [items] }

POST   /api/gallery
       → Upload new gallery item (Admin only)
       Input: { title, description, category, mediaType, file }
       Output: { success, data: newItem }

PUT    /api/gallery/:id
       → Update gallery item (Admin only)
       Input: { title, description, ... }
       Output: { success, data: updatedItem }

DELETE /api/gallery/:id
       → Delete gallery item (Admin only)
       Output: { success, message }
```

---

### Contact Routes

**File:** `server/routes/contact.js`

```
POST   /api/contact
       → Submit contact form (Public)
       Input: { name, email, phone, message }
       Output: { success, message }
       Action: Email sent to admin automatically

GET    /api/contact
       → Get all contact submissions (Admin only)
       Output: { success, data: [contacts] }
```

---

### Visitor Routes

**File:** `server/routes/visitors.js`

```
POST   /api/visitors
       → Track page visit (Public)
       Input: { page }
       Output: { success }

GET    /api/visitors
       → Get visitor statistics (Admin only)
       Output: { success, data: { stats } }
```

---

### Admin Routes

**File:** `server/routes/admin.js`

```
GET    /api/admin/users
       → Get all users (Super Admin only)
       Output: { success, data: [users] }

POST   /api/admin/users
       → Create new admin account (Super Admin only)
       Input: { name, email, password, permissions }
       Output: { success, data: newAdmin }

PUT    /api/admin/users/:id
       → Update admin permissions (Super Admin only)
       Input: { permissions }
       Output: { success, data: updatedAdmin }

DELETE /api/admin/users/:id
       → Delete admin account (Super Admin only)
       Output: { success, message }

GET    /api/admin/dashboard
       → Get dashboard statistics (Super Admin only)
       Output: { success, data: { stats } }
```

---

## 🎨 Frontend Pages & Components

### Pages (Full Page Components)

#### 1. **Home.js** (Public)
- Shows hero section with event information
- Displays upcoming events
- Has "Contact Us" button
- Tracks visitor when page loads

#### 2. **Gallery.js** (Public)
- Shows all uploaded photos/videos
- Filters by category (Ganga Aarti, Wedding, Birthday)
- Click to view full image

#### 3. **Login.js** (Public)
- Email and password input form
- Validates inputs
- Sends credentials to backend
- Redirects to Dashboard if successful

#### 4. **Dashboard.js** (Admin Only)
- Shows admin statistics:
  - Total users
  - Total gallery items
  - Total contacts
  - Total visitors
  - New contacts
- Lists recent gallery items
- Lists recent contact submissions

#### 5. **ClientLogs.js** (Debug)
- Shows all browser console logs
- Persists across page reloads
- Can export logs as JSON
- Can clear logs

---

### Components (Reusable)

#### 1. **Navbar.js**
- Top navigation bar
- Logo and site name
- Links to Home, Gallery, Login
- Shows admin name if logged in
- Logout button

#### 2. **Footer.js**
- Bottom footer section
- Copyright information
- Links to pages

#### 3. **ContactModal.js**
- Modal popup form
- Name, email, phone, message fields
- Submits contact form to backend
- Shows success/error message

#### 4. **PrivateRoute.js**
- Protects admin-only pages
- Checks if user is logged in
- Redirects to login if not authenticated

---

## 🔐 Authentication System

### How Login Works

```
1. User enters email and password
   ↓
2. Frontend sends to: POST /api/auth/login
   ↓
3. Server finds user by email
   ↓
4. Server compares password using bcryptjs.compare()
   ↓
5. If match: Generate JWT token
   ↓
6. Return token + user info to frontend
   ↓
7. Frontend saves token in localStorage
   ↓
8. Can now make authenticated requests
```

### JWT Token

- **What is it?** A token that proves the user is logged in
- **Where stored?** Browser's localStorage
- **How used?** Sent in every API request header:
  ```
  Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
  ```
- **Expires in?** 7 days (can be changed in .env)

### Permissions System

**Two Roles:**

1. **Super Admin**
   - Can create/edit/delete admin accounts
   - View all statistics
   - Full system control

2. **Admin**
   - Can manage gallery items
   - Can view contacts
   - Can view visitor statistics
   - Cannot manage other admins

---

## 🚀 How to Setup & Run

### Step 1: Clone & Install

```bash
# Clone the project
git clone https://github.com/yourusername/ganga_arti.git
cd ganga_arti

# Install all dependencies
npm run install-all
```

### Step 2: Setup Environment Variables

Create `.env` file in `server` folder:

```env
# Server config
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ganga_arti

# JWT
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d

# Email (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_specific_password

# Frontend
REACT_APP_API_URL=http://localhost:5000/api
```

### Step 3: Create Super Admin

```bash
cd server
node scripts/createSuperAdmin.js
```

Follow prompts to enter:
- Name
- Email
- Password

### Step 4: Start the Application

```bash
# From root directory
npm run dev
```

This will start:
- **Backend:** http://localhost:5000
- **Frontend:** http://localhost:3000

### Step 5: Login

1. Open http://localhost:3000 in browser
2. Click "Login"
3. Enter super admin credentials created in Step 3
4. You'll be redirected to Dashboard

---

## ⚠️ Important Fixes & Issues

### 1. **Double Hashing Issue (FIXED)**

**Problem:** Admin couldn't login after super admin created them

**Root Cause:** Password was being hashed twice:
- Once in admin.js (manual hashing)
- Once in User.js pre-save hook

**Solution:** Removed manual hashing, let pre-save hook handle it

**File:** `server/routes/admin.js` (line 73-80)

---

### 2. **Console Clearing on Reload (FIXED)**

**Problem:** Browser console logs disappeared after page refresh

**Solution:** Added localStorage-based persistent logging

**Files:**
- `client/src/utils/clientLogger.js` - Saves logs to localStorage
- `client/src/pages/ClientLogs.js` - UI to view logs

---

### 3. **Unnecessary Token Verification (FIXED)**

**Problem:** Page reloaded after login

**Solution:** Skip token verification when user just logged in

**File:** `client/src/context/AuthContext.js`

---

## 📄 File-by-File Explanation

### Backend Files

#### `server/index.js`
**Purpose:** Server entry point  
**Does:**
- Creates Express app
- Connects to MongoDB
- Sets up middleware
- Registers all routes
- Starts server on port 5000

#### `server/middleware/auth.js`
**Purpose:** Protect routes that need authentication  
**Does:**
- Checks if JWT token is valid
- Checks user role (super admin vs admin)
- Allows/denies access

#### `server/utils/sendEmail.js`
**Purpose:** Send emails via Gmail  
**Does:**
- Takes recipient, subject, message
- Connects to Gmail SMTP
- Sends email

#### `server/utils/generateToken.js`
**Purpose:** Create JWT tokens  
**Does:**
- Takes user ID
- Creates token that expires in 7 days
- Returns token string

---

### Frontend Files

#### `client/src/App.js`
**Purpose:** Main app component  
**Does:**
- Sets up routing
- Wraps app with Auth provider
- Defines all page routes

#### `client/src/context/AuthContext.js`
**Purpose:** Manage login state globally  
**Does:**
- Stores user info in state
- Handles login/logout
- Saves token to localStorage

#### `client/src/utils/api.js`
**Purpose:** Make API calls to backend  
**Does:**
- Creates Axios instance
- Adds JWT token to every request
- Handles errors

#### `client/src/utils/clientLogger.js`
**Purpose:** Log things for debugging  
**Does:**
- Saves logs to localStorage
- Shows them in console
- Persists across reloads

---

## 📊 Data Flow Diagram

### Login Flow
```
User enters credentials
        ↓
Login.js component
        ↓
AuthContext.login()
        ↓
api.post('/auth/login')
        ↓
server/routes/auth.js
        ↓
Find user in MongoDB
        ↓
Compare password using bcryptjs
        ↓
Password match? YES → Generate JWT token
                      ↓
                      Return token + user
                      ↓
                      Save to localStorage
                      ↓
                      Redirect to Dashboard
                      
       Password match? NO → Return error
                            ↓
                            Show error message
```

### Gallery Upload Flow
```
Admin clicks "Upload Photo"
        ↓
Gallery.js form
        ↓
Selects file + enters info
        ↓
api.post('/gallery', formData)
        ↓
Multer saves file to /uploads
        ↓
server/routes/gallery.js saves to MongoDB
        ↓
Returns success
        ↓
Display new photo in gallery
```

---

## 🎓 Key Concepts

### What is MERN?
- **M** = MongoDB (Database)
- **E** = Express.js (Backend framework)
- **R** = React (Frontend framework)
- **N** = Node.js (JavaScript runtime)

### What is JWT?
- Token that proves user is logged in
- Sent with every API request
- Can't be forged because it's signed with a secret

### What is bcryptjs?
- Converts plain text password into hash
- Hash can't be converted back to plain text
- When login: compare entered password hash with stored hash

### What is Mongoose?
- Makes it easier to work with MongoDB
- Defines data structure (schema)
- Validates data before saving

---

## 🆘 Common Issues & Solutions

### Issue: "Cannot connect to MongoDB"
**Solution:** Check MONGODB_URI in .env file, make sure IP is whitelisted in MongoDB Atlas

### Issue: "Email not sending"
**Solution:** Use App Password from Gmail (not regular password), enable "Less secure apps"

### Issue: "CORS error"
**Solution:** Add frontend URL to CORS in server/index.js

### Issue: "Login not working"
**Solution:** Check if admin exists in MongoDB, verify email/password are correct

---

## 📞 Support & Contact

For issues or questions, create an issue in the repository or contact the development team.

---

**Last Updated:** December 6, 2025  
**Version:** 1.0.0  
**Status:** Production Ready

