# Ganga Aarti Event Management System

A complete MERN stack application for managing religious and cultural events like Ganga Aarti, Weddings, Birthdays, etc.

## Features

- 🔐 Email-based authentication with JWT
- 👥 Super Admin and Admin role management
- 📸 Gallery management (Images & Videos)
- 📧 Contact form with email notifications
- 📊 Visitor tracking and analytics
- 🌐 Multilingual support (English/Hindi)
- 💳 Payment structure (Razorpay - Phase 2)
- ☁️ MongoDB Atlas integration

## Project Structure

```
ganga_arti/
├── client/                    # React frontend
│   ├── public/                # Public assets
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   ├── ContactModal.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/           # React Context
│   │   │   └── AuthContext.js
│   │   ├── pages/             # Page components
│   │   │   ├── Home.js
│   │   │   ├── Gallery.js
│   │   │   ├── Login.js
│   │   │   └── Dashboard.js
│   │   ├── utils/             # Utility functions
│   │   │   └── api.js
│   │   ├── i18n.js            # Internationalization
│   │   └── App.js
│   └── package.json
├── server/                     # Express backend
│   ├── models/                 # Mongoose models
│   │   ├── User.js
│   │   ├── Gallery.js
│   │   ├── Contact.js
│   │   ├── Visitor.js
│   │   └── Payment.js
│   ├── routes/                 # API routes
│   │   ├── auth.js
│   │   ├── gallery.js
│   │   ├── contact.js
│   │   ├── visitors.js
│   │   ├── admin.js
│   │   └── payment.js
│   ├── middleware/            # Express middleware
│   │   └── auth.js
│   ├── utils/                 # Utility functions
│   │   ├── generateToken.js
│   │   ├── sendEmail.js
│   │   ├── getLocationFromIP.js
│   │   ├── parseUserAgent.js
│   │   └── googleDrive.js
│   ├── scripts/               # Utility scripts
│   │   └── createSuperAdmin.js
│   ├── uploads/               # Uploaded media files
│   ├── index.js               # Server entry point
│   └── package.json
├── package.json               # Root package.json
├── README.md
└── SETUP.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm run install-all
```

### 2. Environment Variables

Create `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

# Email Configuration (Gmail SMTP)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Razorpay (Phase 2 - Optional)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Google Drive API (Future Enhancement)
GOOGLE_DRIVE_CLIENT_ID=your_client_id
GOOGLE_DRIVE_CLIENT_SECRET=your_client_secret
GOOGLE_DRIVE_REDIRECT_URI=your_redirect_uri
GOOGLE_DRIVE_REFRESH_TOKEN=your_refresh_token
```

### 3. Create Super Admin

After starting the server, you can create a Super Admin user through the API or directly in MongoDB.

### 4. Run the Application

```bash
npm run dev
```

This will start both the server (port 5000) and client (port 3000).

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
- `GET /api/visitors` - Get visitor statistics (Admin)

### Admin
- `GET /api/admin/users` - Get all users (Super Admin)
- `POST /api/admin/users` - Create admin user (Super Admin)
- `PUT /api/admin/users/:id` - Update user permissions (Super Admin)
- `DELETE /api/admin/users/:id` - Delete user (Super Admin)

## Technologies Used

- **Frontend:** React, Bootstrap 5, i18next
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Authentication:** JWT, bcrypt
- **Email:** Nodemailer
- **Payment:** Razorpay (Phase 2)

