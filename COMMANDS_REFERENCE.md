# 🔧 Commands Reference - Run Project Guide

> Complete command reference for running, managing, and deploying the Ganga Aarti Event Management System

---

## 📚 Table of Contents

1. [Initial Setup Commands](#initial-setup-commands)
2. [Run & Start Commands](#run--start-commands)
3. [Development Commands](#development-commands)
4. [Database Commands](#database-commands)
5. [Admin Setup Commands](#admin-setup-commands)
6. [Logs & Debugging Commands](#logs--debugging-commands)
7. [Deployment Commands](#deployment-commands)
8. [Troubleshooting Commands](#troubleshooting-commands)
9. [Git Commands](#git-commands)
10. [NPM Utility Commands](#npm-utility-commands)

---

## 🚀 Initial Setup Commands

### Install Dependencies (First Time Only)

```bash
# Install all dependencies (server + client)
npm run install-all
```

**What it does:**
- Installs server dependencies from `server/package.json`
- Installs client dependencies from `client/package.json`
- Takes 2-3 minutes

---

### Install Only Server Dependencies

```bash
npm run install-server
```

**Or manually:**
```bash
cd server
npm install
cd ..
```

---

### Install Only Client Dependencies

```bash
npm run install-client
```

**Or manually:**
```bash
cd client
npm install
cd ..
```

---

### Verify Installation

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Check all dependencies installed
npm list
```

---

## ▶️ Run & Start Commands

### Run Everything (Server + Client Together) ⭐ RECOMMENDED

```bash
npm run dev
```

**What starts:**
- ✅ Express server on http://localhost:5000
- ✅ React client on http://localhost:3000
- Both run simultaneously in one terminal

**Terminal output:**
```
> ganga-arti-event-management@1.0.0 dev
> concurrently "npm run server" "npm run client"

[0] Server running on port 5000
[1] Compiled successfully!
[1] You can now view the app in the browser.
```

---

### Run Only Server

```bash
npm run server
```

**Or from server folder:**
```bash
cd server
npm run dev
```

**What starts:**
- Express server on http://localhost:5000 only
- Good for testing API with Postman/Thunderclient

---

### Run Only Client

```bash
npm run client
```

**Or from client folder:**
```bash
cd client
npm start
```

**What starts:**
- React app on http://localhost:3000 only
- Good for frontend development

---

### Production Build & Run

```bash
# Build React app for production
cd client
npm run build

# Go back to root
cd ..

# Start server (serves built React app)
cd server
npm start
```

---

## 🛠️ Development Commands

### Start Server in Development Mode with Auto-Reload

```bash
cd server
npm run dev
```

**Uses nodemon for auto-restart on file changes**

---

### Start Client with Hot Reload

```bash
cd client
npm start
```

**Auto-updates in browser when you save changes**

---

### Build React App for Production

```bash
cd client
npm run build
```

**Creates optimized build in `client/build/` folder**

---

### Run Client Tests

```bash
cd client
npm test
```

**Runs Jest test suite**

---

### Eject from Create React App (Advanced)

```bash
cd client
npm run eject
```

⚠️ **Warning:** This is permanent and gives full control of config

---

## 🗄️ Database Commands

### Connect to MongoDB Using Compass (GUI)

1. Download MongoDB Compass: https://www.mongodb.com/try/download/compass
2. Create connection with your MONGODB_URI from `.env`
3. View collections and data visually

---

### Connect Using MongoDB Shell

```bash
# Connect to your cluster
mongosh "mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ganga-arti"

# List all databases
show databases

# Use a specific database
use ganga-arti

# List all collections
show collections

# View all users
db.users.find()

# View all gallery items
db.galleries.find()

# View all contacts
db.contacts.find()

# View all visitors
db.visitors.find()

# Count documents
db.users.countDocuments()

# Delete all data (CAUTION!)
db.users.deleteMany({})
```

---

### Clear All Data (WARNING - DESTRUCTIVE)

```bash
# Delete all users
db.users.deleteMany({})

# Delete all gallery
db.galleries.deleteMany({})

# Delete all contacts
db.contacts.deleteMany({})

# Delete all visitors
db.visitors.deleteMany({})
```

---

## 👨‍💼 Admin Setup Commands

### Create Super Admin Account

```bash
cd server
node scripts/createSuperAdmin.js
```

**Interactive prompt:**
```
? Enter your name: Brijsher Pandey
? Enter your email: brijsher@gmail.com
? Enter password (min 6 characters): Admin@123

✅ Super Admin created successfully!
```

---

### Create Quick Admin (Alternative)

```bash
cd server
node scripts/createAdminQuick.js
```

**Faster version of Super Admin creation**

---

### Reset Super Admin Password

```bash
# 1. Stop the server (Ctrl + C)

# 2. Delete the Super Admin
cd server
node -e "
const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI);
User.deleteOne({ email: 'admin@example.com' }).then(() => {
  console.log('Admin deleted');
  process.exit();
});
"

# 3. Create new Super Admin
node scripts/createSuperAdmin.js

# 4. Start server again
npm run dev
```

---

## 📊 Logs & Debugging Commands

### View Server Logs (Terminal)

```bash
# View real-time server logs
tail -f server/logs/app.log

# View last 50 lines
tail -50 server/logs/app.log

# Search for errors
grep ERROR server/logs/app.log

# Search for specific text
grep "login" server/logs/app.log
```

---

### View Server Logs (Browser)

```
http://localhost:5000/api/logs
```

**Returns JSON format of all logs**

---

### Clear Server Logs

```bash
# Via API
curl -X POST http://localhost:5000/api/logs/clear

# Or manually delete file
rm server/logs/app.log

# Create new log file
touch server/logs/app.log
```

---

### View Browser Console Logs

```
http://localhost:3000/client-logs
```

**View all browser logs stored in localStorage**

---

### Export Logs to JSON

**On the Client Logs page, click "Export as JSON"**

---

### View Network Requests (Browser)

1. Open http://localhost:3000
2. Press `F12` key (or Right-click → Inspect)
3. Click "Network" tab
4. Perform action (login, upload, etc.)
5. See all API requests and responses

---

### View Console Errors (Browser)

1. Press `F12` key
2. Click "Console" tab
3. See all JavaScript errors and logs

---

## 🚀 Deployment Commands

### Prepare for Production Deployment

```bash
# 1. Build React app
cd client
npm run build

# 2. Create production .env in server
cd ../server
# Edit .env with production values
# - MONGODB_URI (production database)
# - JWT_SECRET (keep secret!)
# - EMAIL settings

# 3. Install production dependencies
npm install --production

# 4. Start server
npm start
```

---

### Deploy to Heroku

```bash
# 1. Install Heroku CLI
# Visit https://devcenter.heroku.com/articles/heroku-cli

# 2. Login to Heroku
heroku login

# 3. Create Heroku app
heroku create your-app-name

# 4. Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_jwt_secret
heroku config:set EMAIL_USER=your_email
heroku config:set EMAIL_PASS=your_app_password

# 5. Push to Heroku
git push heroku main

# 6. View logs
heroku logs --tail
```

---

### Deploy to AWS

```bash
# 1. Create EC2 instance
# 2. SSH into instance
ssh -i your_key.pem ubuntu@your_instance_ip

# 3. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 4. Clone project
git clone https://github.com/your_username/ganga-arati.git
cd ganga-arati

# 5. Install dependencies
npm run install-all

# 6. Create .env file
nano server/.env
# Add your configuration

# 7. Build and start
npm run install-all
cd client
npm run build
cd ..
npm start
```

---

## 🔧 Troubleshooting Commands

### Stop All Running Processes

```bash
# Mac/Linux
Ctrl + C

# Kill all Node processes
killall node

# Windows - Use Task Manager or:
taskkill /F /IM node.exe
```

---

### Check if Ports are Available

```bash
# Mac/Linux - Check port 5000
lsof -i :5000

# Mac/Linux - Check port 3000
lsof -i :3000

# Windows - Check port 5000
netstat -ano | findstr :5000

# Windows - Check port 3000
netstat -ano | findstr :3000
```

---

### Kill Process on Specific Port

```bash
# Mac/Linux - Kill process on port 5000
lsof -ti :5000 | xargs kill -9

# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

---

### Clear npm Cache

```bash
npm cache clean --force
```

---

### Reinstall All Dependencies

```bash
# Delete all node_modules
rm -rf node_modules
rm -rf server/node_modules
rm -rf client/node_modules

# Delete lock files
rm -rf package-lock.json
rm -rf server/package-lock.json
rm -rf client/package-lock.json

# Reinstall everything
npm run install-all
```

---

### Test MongoDB Connection

```bash
# Create test file: test-mongo.js
cat > test-mongo.js << 'EOF'
const mongoose = require('mongoose');
require('dotenv').config({ path: './server/.env' });

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
EOF

# Run test
node test-mongo.js

# Clean up
rm test-mongo.js
```

---

### Test Email Configuration

```bash
# Create test file: test-email.js
cat > test-email.js << 'EOF'
const nodemailer = require('nodemailer');
require('dotenv').config({ path: './server/.env' });

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.sendMail({
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER,
  subject: 'Test Email',
  text: 'If you see this, email is working!',
}, (err, info) => {
  if (err) {
    console.error('❌ Email failed:', err.message);
  } else {
    console.log('✅ Email sent successfully!');
  }
  process.exit(0);
});
EOF

# Run test
cd server
node ../test-email.js

# Clean up
rm ../test-email.js
```

---

## 📝 Git Commands

### Clone Project

```bash
git clone https://github.com/brijsher010/ganga-arati.git
cd ganga-arati
```

---

### Check Git Status

```bash
git status
```

---

### Add Changes

```bash
# Add specific file
git add filename.js

# Add all changes
git add .
```

---

### Commit Changes

```bash
git commit -m "Your commit message"
```

---

### Push to GitHub

```bash
# Push to main branch
git push origin main

# Push with upstream
git push -u origin main
```

---

### Pull Latest Changes

```bash
git pull origin main
```

---

### Create New Branch

```bash
git checkout -b feature/new-feature
```

---

### Switch Branch

```bash
git checkout main
```

---

### Merge Branch

```bash
git merge feature/new-feature
```

---

## 📦 NPM Utility Commands

### Check npm Version

```bash
npm --version
```

---

### Update npm

```bash
npm install -g npm@latest
```

---

### List Installed Packages

```bash
npm list
```

---

### Search for Package

```bash
npm search package-name
```

---

### Install Specific Package Version

```bash
npm install package-name@1.2.3
```

---

### Update Package

```bash
npm update package-name
```

---

### Remove Package

```bash
npm uninstall package-name
```

---

### Check for Security Issues

```bash
npm audit
```

---

### Fix Security Issues

```bash
npm audit fix
```

---

## 📋 Quick Command Cheatsheet

| Task | Command | Result |
|------|---------|--------|
| **SETUP** | | |
| Install all deps | `npm run install-all` | Dependencies ready |
| Install server only | `npm run install-server` | Server deps ready |
| Install client only | `npm run install-client` | Client deps ready |
| **RUN** | | |
| Run all (best) | `npm run dev` | Server + Client running |
| Run server only | `npm run server` | Server on 5000 |
| Run client only | `npm run client` | Client on 3000 |
| Production build | `cd client && npm run build` | Build folder created |
| Production start | `npm start` | Production mode |
| **ADMIN** | | |
| Create Super Admin | `cd server && node scripts/createSuperAdmin.js` | Admin account created |
| Quick Admin | `cd server && node scripts/createAdminQuick.js` | Admin account created |
| **LOGS** | | |
| View server logs | `tail -f server/logs/app.log` | Real-time logs |
| View API logs | http://localhost:5000/api/logs | Browser logs |
| View browser logs | http://localhost:3000/client-logs | Browser page |
| Clear server logs | `curl -X POST http://localhost:5000/api/logs/clear` | Logs cleared |
| **PORTS** | | |
| Check port 5000 | `lsof -i :5000` (Mac/Linux) | See what's using it |
| Check port 3000 | `lsof -i :3000` (Mac/Linux) | See what's using it |
| Kill on port 5000 | `lsof -ti :5000 \| xargs kill -9` | Free the port |
| Kill all node | `killall node` (Mac/Linux) | Stop all Node processes |
| **MAINTENANCE** | | |
| Clear npm cache | `npm cache clean --force` | Fresh cache |
| Reinstall deps | `rm -rf */node_modules && npm run install-all` | Clean reinstall |
| Check npm version | `npm --version` | Show version |
| Update npm | `npm install -g npm@latest` | Latest npm |
| **GIT** | | |
| Clone project | `git clone https://github.com/brijsher010/ganga-arati.git` | Project copied |
| Check status | `git status` | See changes |
| Add changes | `git add .` | Stage changes |
| Commit | `git commit -m "message"` | Save changes |
| Push | `git push origin main` | Upload to GitHub |
| Pull | `git pull origin main` | Download changes |

---

## 🎯 Common Usage Scenarios

### Scenario 1: First Time Setup on New Computer

```bash
# 1. Clone project
git clone https://github.com/brijsher010/ganga-arati.git
cd ganga-arati

# 2. Install all dependencies
npm run install-all

# 3. Create .env file in server folder
# (Manually add MONGODB_URI, EMAIL settings, JWT_SECRET)

# 4. Create Super Admin
cd server
node scripts/createSuperAdmin.js
cd ..

# 5. Run everything
npm run dev

# 6. Open browser
# http://localhost:3000
```

---

### Scenario 2: Daily Development Work

```bash
# Morning - Start working
npm run dev

# Make code changes (auto-reload)

# Evening - Push changes to GitHub
git add .
git commit -m "Fix: description of changes"
git push origin main

# Stop everything
Ctrl + C
```

---

### Scenario 3: Debugging Issues

```bash
# 1. View server logs
tail -f server/logs/app.log

# 2. View client logs
# Open http://localhost:3000/client-logs

# 3. Check browser console
# Press F12 → Console tab

# 4. Check network requests
# Press F12 → Network tab

# 5. Restart everything
# Ctrl + C
npm run dev
```

---

### Scenario 4: Deployment

```bash
# 1. Make sure everything works locally
npm run dev
# Test thoroughly

# 2. Stop server
# Ctrl + C

# 3. Build for production
cd client
npm run build
cd ..

# 4. Push to GitHub
git add .
git commit -m "Ready for deployment"
git push origin main

# 5. Deploy to hosting platform
# (Heroku, AWS, DigitalOcean, etc.)
```

---

### Scenario 5: Port Already in Use

```bash
# 1. Check what's using port 5000
lsof -i :5000

# 2. Kill the process
lsof -ti :5000 | xargs kill -9

# 3. Verify port is free
lsof -i :5000
# Should show nothing

# 4. Start server again
npm run dev
```

---

### Scenario 6: MongoDB Connection Issues

```bash
# 1. Test connection
cd server
node -e "const mongoose = require('mongoose'); require('dotenv').config(); mongoose.connect(process.env.MONGODB_URI).then(() => console.log('✅ Connected')).catch(err => console.log('❌', err.message));"

# 2. If failed, check:
# - MONGODB_URI in .env file
# - IP whitelisted in MongoDB Atlas
# - Database user password correct
```

---

## 🚨 Important Safety Commands

### BACKUP Before Deployment

```bash
# Create backup folder
mkdir backup_$(date +%Y%m%d)

# Copy everything
cp -r . backup_$(date +%Y%m%d)/

# Or use git
git tag backup_$(date +%Y%m%d)
git push origin backup_$(date +%Y%m%d)
```

---

### RESTORE from Backup

```bash
# Restore from folder
cp -r backup_YYYYMMDD/* .

# Or restore from git tag
git checkout backup_YYYYMMDD
```

---

### DELETE All Data (CAUTION!)

```bash
# This CANNOT be undone!
cd server
node -e "
const mongoose = require('mongoose');
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI);
const db = mongoose.connection.db;
db.dropDatabase().then(() => {
  console.log('❌ Database deleted!');
  process.exit();
});
"
```

---

## 💡 Pro Tips

### Tip 1: Use Aliases for Faster Commands

```bash
# Add to your ~/.zshrc or ~/.bashrc file
alias start-ganga="cd /path/to/ganga_arti && npm run dev"
alias logs-ganga="tail -f /path/to/ganga_arti/server/logs/app.log"

# Then just use:
start-ganga
logs-ganga
```

---

### Tip 2: Monitor Multiple Terminals

```bash
# Terminal 1 - Server logs
tail -f server/logs/app.log

# Terminal 2 - Start development
npm run dev

# Terminal 3 - Git operations
git status
git add .
git commit -m "message"
```

---

### Tip 3: Use Process Manager in Production

```bash
# Install PM2
npm install -g pm2

# Start with PM2
pm2 start server/index.js --name "ganga-arti"

# View status
pm2 status

# View logs
pm2 logs ganga-arti

# Restart
pm2 restart ganga-arti

# Stop
pm2 stop ganga-arti
```

---

## 📞 Help & Support

**Command not working?**
1. Check spelling
2. Verify you're in correct folder
3. Check prerequisites (Node.js, npm)
4. Run troubleshooting commands
5. Check FRESH_INSTALL_GUIDE.md

**Need more help?**
1. Check DOCUMENTATION.md
2. Check QUICK_REFERENCE.md
3. Check browser console (F12)
4. Check server logs

---

**All commands reference ready to copy and use!** ✅

Created: December 6, 2025  
Status: Complete and tested
