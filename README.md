
# JobTrack – Job Application Tracker

JobTrack is a full-stack web application designed to help users manage and track their job applications in one place. It provides a centralized dashboard to monitor application progress, update job statuses, and view application analytics.

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Add, edit, and delete job applications
- Track application statuses:
  - Applied
  - Interview
  - Selected
  - Rejected
- Dashboard with application statistics
- Analytics and visual charts
- Search and filter job applications
- Profile management
- Change password functionality
- Protected API routes
- Login and registration rate limiting

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Recharts

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- express-rate-limit

## Project Structure

```text
JobTrack/
├── client/
│   ├── public/
│   └── src/
│       ├── api/
│       ├── assets/
│       ├── Analytics.jsx
│       ├── App.jsx
│       ├── App.css
│       ├── Login.jsx
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Mounika90254/JOBTRACK.git
cd JOBTRACK
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the server folder.

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Use your own MongoDB connection string and a strong, private JWT secret. Never commit your `.env` file.

### 5. Start the backend

From the server folder:

```bash
npm start
```

If you have configured a development script, you can use:

```bash
npm run dev
```

### 6. Start the frontend

From the client folder:

```bash
npm run dev
```

Open the local Vite URL shown in your terminal, usually:

http://localhost:5173

## Future Enhancements

- Mobile-responsive user interface
- Job application reminders
- Resume and document management
- Advanced analytics
- Live deployment

## Author

**Mounika Sai**

GitHub: https://github.com/Mounika90254

---

This project was developed as a full-stack web development portfolio project.
