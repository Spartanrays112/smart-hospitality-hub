# Smart Hospitality Hub

A modern full-stack hotel booking and management platform built using React, Vite, Node.js, Express, and MongoDB.

---

## Features

- User room booking system
- Event booking system
- Secure JWT Authentication
- Role-based access control
  - Admin
  - Manager
  - User
- Admin dashboard for managing users and managers
- Manager dashboard for handling rooms and events
- Razorpay payment integration
- Cloudinary image upload support
- Email notifications using Nodemailer and Mailtrap
- Responsive and modern UI

---

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- React Hook Form

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication
- JWT
- bcryptjs

### Other Services
- Cloudinary
- Razorpay
- Nodemailer
- Mailtrap

---

## Installation

### Clone Repository

```bash
git clone https://github.com/Spartanrays112/smart-hospitality-hub.git
```

---

## Install Frontend Dependencies

```bash
cd client
npm install
```

---

## Install Backend Dependencies

```bash
cd server
npm install
```

---

## Run Project

### Frontend

```bash
npm run dev
```

### Backend

```bash
npm start
```

---

## Environment Variables

Create a `.env` file inside the server folder and add:

```env
MONGO_URI=

JWT_SECRET=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

RAZORPAY_KEY_ID=
RAZORPAY_SECRET=

MAILTRAP_USER=
MAILTRAP_PASS=
```

---

## Future Improvements

- Real-time booking updates
- Advanced analytics dashboard
- Booking history tracking
- Multi-language support
- Live chat support

---

## Author

Yash Vasiyar

GitHub: https://github.com/Spartanrays112
