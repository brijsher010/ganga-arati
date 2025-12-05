# Setup Guide - Ganga Aarti Event Management System

## Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account (or local MongoDB)
- Gmail account (for email notifications)

## Step 1: Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

## Step 2: Configure Environment Variables

### Server Configuration

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key_min_32_characters
JWT_EXPIRE=7d

# Email Configuration (Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password

# Razorpay (Phase 2 - Optional)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
PAYMENT_ENABLED=false

# Google Drive API (Future Enhancement)
GOOGLE_DRIVE_CLIENT_ID=your_client_id
GOOGLE_DRIVE_CLIENT_SECRET=your_client_secret
GOOGLE_DRIVE_REDIRECT_URI=your_redirect_uri
GOOGLE_DRIVE_REFRESH_TOKEN=your_refresh_token
```

### Gmail App Password Setup

1. Go to your Google Account settings
2. Enable 2-Step Verification
3. Go to App Passwords
4. Generate a new app password for "Mail"
5. Use this password in `EMAIL_PASS`

### MongoDB Atlas Setup

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Create a database user
4. Whitelist your IP address (or use 0.0.0.0/0 for development)
5. Get your connection string and replace `<password>` with your password
6. Add the connection string to `MONGODB_URI`

## Step 3: Create Super Admin

Run the script to create your first Super Admin user:

```bash
cd server
node scripts/createSuperAdmin.js
```

Follow the prompts to enter:
- Name
- Email
- Password (minimum 6 characters)

## Step 4: Run the Application

### Development Mode (Both Server and Client)

From the root directory:

```bash
npm run dev
```

This will start:
- Server on http://localhost:5000
- Client on http://localhost:3000

### Run Separately

**Server only:**
```bash
cd server
npm run dev
```

**Client only:**
```bash
cd client
npm start
```

## Step 5: Access the Application

1. **Public Website**: http://localhost:3000
2. **Admin Dashboard**: http://localhost:3000/login
   - Login with your Super Admin credentials

## Features Overview

### Public Features
- View gallery of events (images and videos)
- Language toggle (English/Hindi)
- Contact form (appears after 30 seconds on homepage)
- Visitor tracking (automatic)

### Admin Features
- Upload gallery items (images/videos)
- Manage gallery (view, edit, delete)
- View contact form submissions
- View visitor statistics
- Manage admin users (Super Admin only)

### Super Admin Features
- All admin features
- Create/update/delete admin users
- Assign permissions to admin users
- View dashboard statistics

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Gallery
- `GET /api/gallery` - Get all gallery items
- `POST /api/gallery` - Create gallery item (Admin)
- `PUT /api/gallery/:id` - Update gallery item (Admin)
- `DELETE /api/gallery/:id` - Delete gallery item (Admin)

### Contact
- `POST /api/contact` - Submit contact form

### Visitors
- `POST /api/visitors` - Track visitor
- `GET /api/visitors` - Get visitor statistics (Admin)

### Admin
- `GET /api/admin/users` - Get all users (Super Admin)
- `POST /api/admin/users` - Create admin user (Super Admin)
- `PUT /api/admin/users/:id` - Update user permissions (Super Admin)
- `DELETE /api/admin/users/:id` - Delete user (Super Admin)
- `GET /api/admin/dashboard` - Get dashboard statistics (Super Admin)

## Troubleshooting

### MongoDB Connection Issues
- Verify your MongoDB Atlas connection string
- Check IP whitelist settings
- Ensure database user credentials are correct

### Email Not Sending
- Verify Gmail app password is correct
- Check if 2-Step Verification is enabled
- Ensure `EMAIL_USER` and `EMAIL_PASS` are set correctly

### File Upload Issues
- Ensure `server/uploads` directory exists
- Check file size limits (default: 50MB)
- Verify file types are supported (images: jpg, png, gif; videos: mp4, mov, avi)

### CORS Issues
- Ensure server is running on port 5000
- Check client proxy configuration in `client/package.json`

## Production Deployment

1. Build the React app:
   ```bash
   cd client
   npm run build
   ```

2. Serve the build folder from Express:
   - Update `server/index.js` to serve static files from `client/build`

3. Set environment variables on your hosting platform

4. Use a process manager like PM2 for Node.js

5. Configure reverse proxy (nginx) if needed

## Support

For issues or questions, please refer to the main README.md file.

