# 🚀 Fresh Install Guide - Run Project on Another System

> Complete step-by-step guide to setup and run Ganga Aarti Event Management System from scratch on any computer

---

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- ✅ **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- ✅ **npm** (comes with Node.js)
- ✅ **Git** (to clone repository) - [Download](https://git-scm.com/)
- ✅ **MongoDB Atlas Account** (free) - [Sign up](https://www.mongodb.com/cloud/atlas)
- ✅ **Gmail Account** (for email notifications)
- ✅ **All code files** (from GitHub or provided folder)

---

## 🔧 Step-by-Step Installation

### Step 1: Verify Prerequisites

Open terminal and check if everything is installed:

```bash
node --version      # Should show v14 or higher
npm --version       # Should show 6.x or higher
git --version       # Should show git version
```

**If any are missing:**
- Download Node.js from https://nodejs.org/ (includes npm)
- Download Git from https://git-scm.com/

---

### Step 2: Get the Project Files

#### Option A: Clone from GitHub (if pushed)
```bash
git clone https://github.com/brijsher010/ganga-arati.git
cd ganga-arati
```

#### Option B: Copy folder manually
If you have the folder with all files:
```bash
cd /path/to/ganga_arti
```

---

### Step 3: Install All Dependencies

From the root directory of the project:

```bash
npm run install-all
```

**What this does:**
- Installs server dependencies (in `server/` folder)
- Installs client dependencies (in `client/` folder)
- Takes about 2-3 minutes

**If you want to do it manually:**
```bash
# Install server dependencies
cd server
npm install
cd ..

# Install client dependencies
cd client
npm install
cd ..
```

**What gets installed:**
- **Server:** Express, MongoDB, JWT, bcryptjs, nodemailer, cors, multer, etc.
- **Client:** React, React-Router, Axios, Bootstrap, i18next, etc.

---

### Step 4: Setup MongoDB Database

#### Option A: Use MongoDB Atlas (Cloud - Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Sign Up" (or Sign In if you have account)
3. Create a new organization and project
4. Click "Create" to create a cluster
5. Choose "M0" (Free tier) → Click "Create"
6. Wait 5-10 minutes for cluster to be ready
7. Click "Connect"
8. Choose "Connect your application"
9. Copy the connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`)
10. Replace `<password>` with your database password

**In your connection string:**
- Replace `<password>` with your actual password
- Replace `myFirstDatabase` with `ganga-arti` (or any name)
- Final example: `mongodb+srv://myuser:mypass123@cluster0.abcd.mongodb.net/ganga-arti?retryWrites=true&w=majority`

#### Option B: Use Local MongoDB

If you prefer local database:

1. Download MongoDB Community from https://www.mongodb.com/try/download/community
2. Install it
3. Run `mongod` command in terminal
4. Use this connection string: `mongodb://localhost:27017/ganga-arti`

---

### Step 5: Setup Gmail for Email Notifications

1. Open Gmail: https://mail.google.com
2. Go to Account Settings
3. Click "Security" on left side
4. Enable "2-Step Verification" (if not already)
5. After enabling 2-Step, look for "App passwords" option
6. Select "Mail" and "Windows Computer" (or your device)
7. Google will generate a 16-character password
8. Copy this password (you'll use it in Step 6)

---

### Step 6: Create Environment Variables File

#### Create `.env` file in `server` folder:

**Path:** `server/.env`

**Create this file with content below (replace YOUR VALUES):**

```env
# PORT AND DATABASE
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/ganga-arti?retryWrites=true&w=majority

# JWT AUTHENTICATION
JWT_SECRET=your_super_secret_key_min_32_characters_make_it_long_and_random
JWT_EXPIRE=7d

# EMAIL CONFIGURATION (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_character_app_password

# RAZORPAY (Optional - Phase 2)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret
PAYMENT_ENABLED=false

# GOOGLE DRIVE (Optional - Future Enhancement)
GOOGLE_DRIVE_CLIENT_ID=your_client_id
GOOGLE_DRIVE_CLIENT_SECRET=your_client_secret
GOOGLE_DRIVE_REDIRECT_URI=http://localhost:5000/auth/google/callback
GOOGLE_DRIVE_REFRESH_TOKEN=your_refresh_token
```

**What to replace:**
- `YOUR_USERNAME` → Username you created in MongoDB Atlas
- `YOUR_PASSWORD` → Password you set in MongoDB Atlas
- `cluster0.xxxxx.mongodb.net` → Your actual cluster URL (copy from MongoDB Atlas connection string)
- `your_super_secret_key_min_32_characters_make_it_long_and_random` → Make up a long random string (at least 32 characters)
- `your_email@gmail.com` → Your Gmail email address
- `your_16_character_app_password` → The password you got from Gmail (16 characters)

**Example .env file:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://brijsher:Pass123@cluster0.abcd.mongodb.net/ganga-arti?retryWrites=true&w=majority
JWT_SECRET=aSuperLongRandomKeyWith32CharactersOrMoreMakeItLongerPlease12345
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=myemail@gmail.com
EMAIL_PASS=abcdefghijklmnop
RAZORPAY_KEY_ID=rzp_test_1234567890
RAZORPAY_KEY_SECRET=my_razorpay_secret_key
PAYMENT_ENABLED=false
```

---

### Step 7: Create Super Admin Account

Open terminal in the `server` directory:

```bash
cd server
node scripts/createSuperAdmin.js
```

**You'll be asked to enter:**
1. Your Name (e.g., "Admin User")
2. Your Email (e.g., "admin@example.com")
3. Your Password (min 6 characters, e.g., "Admin@123")

**Example output:**
```
? Enter your name: Brijsher Pandey
? Enter your email: brijsher@gmail.com
? Enter password (min 6 characters): Admin@123

✅ Super Admin created successfully!
Email: brijsher@gmail.com
Password: Admin@123
```

---

### Step 8: Start the Application

From the **root directory** of the project:

```bash
npm run dev
```

**What happens:**
- Server starts on http://localhost:5000
- Client starts on http://localhost:3000
- Both run simultaneously

**Output should show:**
```
> ganga-arti-event-management@1.0.0 dev
> concurrently "npm run server" "npm run client"

[0] Server starting...
[1] Client starting...
[0] ✓ Connected to MongoDB
[0] Server running on port 5000
[1] Compiled successfully!
[1] You can now view the app in the browser...
```

---

### Step 9: Access the Application

Open your web browser:

**Public Website:**
- http://localhost:3000

**Admin Login:**
- Click "Login" or go to http://localhost:3000/login
- Email: (what you entered in Step 7)
- Password: (what you entered in Step 7)
- Click "Login"

---

## 📁 File Structure Check

After installation, verify these folders exist:

```
your_project_folder/
├── client/                    # ✅ React frontend code
│   ├── node_modules/          # ✅ Client dependencies
│   ├── public/                # ✅ Public assets
│   ├── src/                   # ✅ React source code
│   ├── package.json           # ✅ Client dependencies list
│   └── package-lock.json      # ✅ Lock file
│
├── server/                    # ✅ Express backend code
│   ├── node_modules/          # ✅ Server dependencies
│   ├── models/                # ✅ Database models
│   ├── routes/                # ✅ API routes
│   ├── middleware/            # ✅ Express middleware
│   ├── utils/                 # ✅ Helper functions
│   ├── scripts/               # ✅ Setup scripts
│   ├── uploads/               # ✅ Uploaded files folder
│   ├── logs/                  # ✅ Log files folder
│   ├── .env                   # ✅ Environment variables (YOU CREATE THIS)
│   ├── index.js               # ✅ Server entry point
│   ├── package.json           # ✅ Server dependencies list
│   └── package-lock.json      # ✅ Lock file
│
├── package.json               # ✅ Root package.json
├── SETUP.md                   # ✅ Setup instructions
├── README.md                  # ✅ Project info
└── ...other files
```

---

## ✅ Verification Checklist

After setup, verify everything works:

### 1. Server is running
```bash
# In server folder, should see:
✓ Connected to MongoDB
Server running on port 5000
```

### 2. Client is running
```bash
# In client folder, should see:
Compiled successfully!
```

### 3. Access the website
- Open http://localhost:3000
- You should see the Ganga Aarti homepage

### 4. Login with Super Admin
- Click "Login"
- Enter your Super Admin email and password
- Should redirect to Dashboard

### 5. View Dashboard
- See "Gallery", "Contacts", "Visitors" menus
- Click "Upload Gallery" to test file upload

---

## 🔧 Common Issues & Solutions

### Issue 1: "npm: command not found"
**Solution:** Node.js not installed
- Download from https://nodejs.org/
- Restart terminal after installing

### Issue 2: "Cannot find module"
**Solution:** Dependencies not installed
```bash
npm run install-all
```

### Issue 3: "MongoDB connection error"
**Possible causes:**
- Wrong MONGODB_URI in .env
- MongoDB Atlas IP not whitelisted
- Database user password wrong
- Missing `.env` file

**Solution:**
1. Check `.env` file exists in `server/` folder
2. Test connection string: https://www.mongodb.com/try/download/compass (visual tool)
3. Verify IP whitelist in MongoDB Atlas (set to 0.0.0.0/0 for development)

### Issue 4: "Port 5000 already in use"
**Solution:** Another app using port 5000
```bash
# Mac/Linux - Find and kill process
lsof -i :5000
kill -9 <PID>

# Windows - Use Task Manager or:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Issue 5: "Port 3000 already in use"
**Solution:** Similar to above
```bash
# Mac/Linux
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Issue 6: "Gmail error sending email"
**Check:**
1. 2-Step Verification enabled on Gmail
2. App Password generated correctly (16 characters)
3. App Password in `.env` is exactly correct
4. EMAIL_USER is your full Gmail address

### Issue 7: "Blank page loads, nothing shows"
**Solution:**
1. Check browser console (F12 → Console tab)
2. Check if server is running (http://localhost:5000 in browser)
3. Restart both server and client

### Issue 8: "Login fails with wrong credentials"
**Check:**
1. Super Admin account was created successfully (Step 7)
2. Email and password exactly as created
3. Try again (sometimes takes few seconds)
4. Check server logs for errors

---

## 🚀 Next Steps After Installation

### 1. Test the Application
- Upload gallery images
- Submit contact form
- View admin dashboard
- Create another admin account (Super Admin only)

### 2. Customize
- Change website name/branding
- Add your logo
- Update colors
- Add more features

### 3. Deploy (Phase 2)
- Push to GitHub
- Deploy on Heroku/AWS/DigitalOcean
- Setup custom domain

### 4. Add More Features
- Payment integration (Razorpay)
- Google Drive backup
- Mobile app
- Advanced analytics

---

## 💡 Development Tips

### View Server Logs
```bash
# Server logs are in:
server/logs/app.log
```

### View Browser Logs
- Open http://localhost:3000/client-logs

### View API Logs
- http://localhost:5000/api/logs

### Stop the Application
```bash
Press Ctrl + C in terminal
```

### Restart the Application
```bash
npm run dev
```

### Clear Database (WARNING - Deletes all data)
```bash
# In MongoDB Atlas:
1. Go to Collections
2. Delete all documents
3. Or drop the entire database
```

---

## 📞 Quick Reference

| Task | Command | Result |
|------|---------|--------|
| Install all dependencies | `npm run install-all` | Both client & server ready |
| Start application | `npm run dev` | Both running on localhost |
| Start only server | `cd server && npm run dev` | Server on 5000 |
| Start only client | `cd client && npm start` | Client on 3000 |
| Create Super Admin | `cd server && node scripts/createSuperAdmin.js` | Admin account created |
| View server logs | `cat server/logs/app.log` | See server activity |
| View API logs | http://localhost:5000/api/logs | JSON format logs |
| View browser logs | http://localhost:3000/client-logs | Browser logs page |
| Stop application | `Ctrl + C` | Stops both servers |

---

## 📊 Project Structure Overview

```
FRONTEND (React - Port 3000)
  ↓
  Client makes API calls
  ↓
BACKEND (Express - Port 5000)
  ↓
  Backend connects to
  ↓
DATABASE (MongoDB - Cloud)
```

**Data Flow:**
1. User opens http://localhost:3000
2. React loads page
3. User fills form / clicks button
4. Frontend sends request to http://localhost:5000/api/...
5. Backend receives request
6. Backend queries MongoDB
7. Backend returns response
8. Frontend updates page

---

## ✨ Features to Test

After installation, test these features:

- ✅ Visit public website (homepage)
- ✅ View gallery (if any images exist)
- ✅ Contact form appears after 30 seconds
- ✅ Submit contact form
- ✅ Admin login with credentials
- ✅ Upload gallery image (Admin)
- ✅ View dashboard statistics
- ✅ Language toggle (English/Hindi)
- ✅ Visitor tracking

---

## 🎯 Troubleshooting Commands

Try these if something doesn't work:

```bash
# Clear npm cache
npm cache clean --force

# Reinstall all dependencies
rm -rf node_modules server/node_modules client/node_modules
npm run install-all

# Kill all node processes
killall node        # Mac/Linux
taskkill /F /IM node.exe  # Windows

# Check if ports are available
lsof -i :5000       # Mac/Linux
netstat -ano | findstr :5000  # Windows

# View Node.js version
node --version

# Update npm
npm install -g npm@latest
```

---

## 📚 Documentation Files

After installation, read these for more info:

1. **START_HERE.md** - Navigation guide for all docs
2. **QUICK_REFERENCE.md** - Commands and quick lookup
3. **DOCUMENTATION.md** - Complete project guide
4. **ARCHITECTURE.md** - System design and flows
5. **README.md** - Project overview
6. **SETUP.md** - Detailed setup instructions

---

## ✅ Installation Complete!

If you reached here successfully:

✅ Node.js and npm installed  
✅ Project files copied/cloned  
✅ Dependencies installed  
✅ MongoDB connected  
✅ Gmail configured  
✅ .env file created  
✅ Super Admin account created  
✅ Application running  

**You're ready to use the application!**

---

## 🎉 Summary

**Total Installation Time:** 15-20 minutes

**What you have:**
- ✅ Full-stack application running locally
- ✅ Admin dashboard working
- ✅ Database connected
- ✅ Email notifications ready
- ✅ All features accessible

**Start using:**
- Public: http://localhost:3000
- Admin: http://localhost:3000/login

---

**Created for easy fresh installation on any system** 🚀

For questions, check QUICK_REFERENCE.md → "Common Errors & Fixes"
