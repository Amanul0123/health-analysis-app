# 🏥 HealthTrack - MERN Stack Health Analysis App

A full-stack health tracking and analysis application built with MongoDB, Express.js, React, and Node.js.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)
![React](https://img.shields.io/badge/react-18.2.0-blue)

## 📋 Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- 🔐 **User Authentication** - Secure JWT-based authentication with password hashing
- 📊 **Health Assessment** - Track 5 key health metrics (sleep, appetite, stress, activity, mood)
- 📈 **Data Visualization** - Interactive charts using Recharts
- 🤖 **AI Analysis** - Smart health recommendations based on metrics
- 📜 **History Tracking** - View and analyze past health assessments
- 🎨 **Modern UI** - Responsive design with Tailwind CSS
- 🔒 **Protected Routes** - Secure API endpoints with middleware
- ✅ **Form Validation** - Input validation on both frontend and backend

## 🎬 Demo

[[Live Demo Link](https://claude.ai/public/artifacts/687ff096-dbbb-46c2-9716-bca0ca1d73d8)] - 

### Demo Credentials
```
Email: demo@healthtrack.com
Password: demo123
```

## 🛠️ Tech Stack

### Frontend
- React 18
- Tailwind CSS
- Recharts (Data Visualization)
- Axios (HTTP Client)
- Lucide React (Icons)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (Authentication)
- Bcrypt.js (Password Hashing)
- Express Validator

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (v4.4 or higher)
- [Git](https://git-scm.com/)
- npm or yarn package manager

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/Amanul0123/health-analysis-app.git
cd healthtrack-mern
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/health-analysis
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On macOS (using Homebrew)
brew services start mongodb-community

# On Ubuntu/Debian
sudo systemctl start mongod

# On Windows
net start MongoDB
```

## 🔧 Environment Variables

### Backend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port number | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/health-analysis` |
| `JWT_SECRET` | Secret key for JWT tokens | `your_secret_key` |
| `NODE_ENV` | Environment mode | `development` or `production` |

### Frontend (.env)

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API URL | `http://localhost:5000/api` |

## 🏃‍♂️ Running the Application

### Development Mode

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm start
```
Frontend will run on `http://localhost:3000`

### Production Mode

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend:**
```bash
cd backend
npm start
```

## 📚 API Documentation

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Health Endpoints (Protected)

#### Submit Health Assessment
```http
POST /api/health
Authorization: Bearer {token}
Content-Type: application/json

{
  "sleep": 8,
  "appetite": 7,
  "stress": 4,
  "activity": 6,
  "mood": 8
}
```

**Response:**
```json
{
  "_id": "record_id",
  "userId": "user_id",
  "scores": {
    "sleep": 8,
    "appetite": 7,
    "stress": 6,
    "activity": 6,
    "mood": 8
  },
  "overall": 7.0,
  "recommendation": "Excellent! Your health metrics are great.",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

#### Get Health History
```http
GET /api/health/history
Authorization: Bearer {token}
```

#### Get Specific Record
```http
GET /api/health/:id
Authorization: Bearer {token}
```

## 📁 Project Structure

```
healthtrack-mern/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database configuration
│   ├── models/
│   │   ├── User.js               # User model
│   │   └── HealthRecord.js       # Health record model
│   ├── routes/
│   │   ├── auth.js               # Authentication routes
│   │   └── health.js             # Health routes
│   ├── middleware/
│   │   └── auth.js               # JWT authentication middleware
│   ├── server.js                 # Express server entry point
│   ├── package.json              # Backend dependencies
│   └── .env                      # Environment variables
│
├── frontend/
│   ├── public/
│   │   └── index.html            # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthPage.jsx      # Login/Register component
│   │   │   ├── Dashboard.jsx     # Main dashboard
│   │   │   ├── HealthForm.jsx    # Health assessment form
│   │   │   ├── ResultDashboard.jsx  # Results with charts
│   │   │   └── HealthHistory.jsx    # History view
│   │   ├── services/
│   │   │   └── api.js            # API service layer
│   │   ├── App.jsx               # Main app component
│   │   ├── index.js              # React entry point
│   │   └── index.css             # Tailwind CSS imports
│   ├── package.json              # Frontend dependencies
│   ├── tailwind.config.js        # Tailwind configuration
│   └── .env                      # Environment variables
│
├── .gitignore
├── README.md
└── LICENSE
```

## 📸 Screenshots

### Login/Register Page
![Auth Page](screenshots/auth.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Health Assessment Form
![Health Form](screenshots/form.png)

### Results with Charts
![Results](screenshots/results.png)

### Health History
![History](screenshots/history.png)

## 🧪 Testing

### Run Backend Tests
```bash
cd backend
npm test
```

### Run Frontend Tests
```bash
cd frontend
npm test
```

### Deploy Frontend (Vercel)

```bash
cd frontend
npm install -g vercel
vercel deploy
```

### Deploy Frontend (Netlify)

```bash
cd frontend
npm run build
# Drag and drop the 'build' folder to Netlify
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards

- Follow ESLint configuration
- Write meaningful commit messages
- Add comments for complex logic
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Amanul Haque**
- GitHub: [@Amanul0123](https://github.com/Amanul0123)
- LinkedIn: [Amanul Haque](https://www.linkedin.com/in/amanul-haque-321505228)
- Email: amanulhaque376@gmail.com

## 🙏 Acknowledgments

- [React Documentation](https://reactjs.org/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Recharts](https://recharts.org/)

## 📞 Support

For support, email amanulhaque376@gmail.com or open an issue in the repository.

## 🗺️ Roadmap

- [ ] Add email notifications
- [ ] Implement social login (Google, Facebook)
- [ ] Add export data functionality (PDF, CSV)
- [ ] Create mobile app version
- [ ] Add dark mode
- [ ] Implement real AI/ML for health predictions
- [ ] Add multi-language support
- [ ] Create admin dashboard
- [ ] Add data analytics and insights
- [ ] Implement real-time updates with WebSockets

## ⚠️ Known Issues

- None at the moment. Please report any issues you find!

---

**Star ⭐ this repository if you find it helpful!**

Made with ❤️ by [Amanul Haque]