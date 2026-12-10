
# JobTrack – Job Application Tracker

A full-stack MERN application that helps users manage, organize, and track their job applications in one place. JobTrack provides a centralized dashboard, application status tracking, and visual analytics to make the job search process easier and more organized.

---

## 1. Project Overview

JobTrack is designed to simplify job application management. Users can create an account, securely log in, add job applications, update application statuses, and monitor their progress through an interactive dashboard.

**GitHub Repository:**  
https://github.com/Mounika90254/JOBTRACK

---

## 2. Features and Functionality

### Authentication and Security
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Login and registration rate limiting.
- Profile management.
- Change password functionality.

### Job Application Management
- Add new job applications.
- Edit existing application details.
- Delete job applications.
- Track application statuses:
  - Applied
  - Interview
  - Selected
  - Rejected
- Search applications by company or job role.
- Filter applications by status.

### Dashboard and Analytics
- Total applications overview.
- Interview, selected, and rejected application statistics.
- Application status visualization.
- Interview and selection rate calculations.
- Interactive charts using Recharts.

---

## 3. Technology Stack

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
- REST API

### Database
- MongoDB Atlas
- Mongoose

### Authentication and Security
- JSON Web Token (JWT)
- bcryptjs
- express-rate-limit
- CORS

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Code0 (AI-assisted development)

---

## 4. Application Architecture

JobTrack follows a MERN stack architecture. The React frontend communicates with the Express backend through REST APIs. The backend handles authentication, business logic, and database operations.

### Architecture Diagram

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios REST API Requests]
    C --> D[Express Backend]
    D --> E[Authentication Middleware]
    E --> F[Controllers]
    F --> G[Mongoose Models]
    G --> H[(MongoDB Atlas)]
    H --> G
    G --> F
    F --> D
    D --> B
```

### Architecture Components

- **Frontend:** React.js handles the user interface, dashboard, forms, and analytics.
- **Backend:** Node.js and Express.js handle API requests and application logic.
- **Authentication:** JWT provides authentication for protected routes.
- **Middleware:** Handles authorization and request protection.
- **Database:** MongoDB Atlas stores user information and job application records.
- **Communication:** Axios connects the frontend to backend REST APIs.

---

## 5. Project Structure

```text
JobTrack/
│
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
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── .gitignore
└── README.md
```

---

## 6. Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Mounika90254/JOBTRACK.git
cd JOBTRACK
```

### Step 2: Install Frontend Dependencies

```bash
cd client
npm install
```

### Step 3: Install Backend Dependencies

Open another terminal from the main project folder:

```bash
cd server
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Replace the placeholder values with your own MongoDB connection string and a strong private JWT secret.

**Important:** Never upload your `.env` file, database credentials, or JWT secret to GitHub.

For production deployment, update `FRONTEND_URL` with your deployed frontend URL.

### Step 5: Start the Backend

From the server folder:

```bash
npm start
```

For development, if the development script is configured:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Step 6: Start the Frontend

From the client folder:

```bash
npm run dev
```

Open the URL displayed by Vite, usually:

```text
http://localhost:5173
```

### Health Check

The backend health endpoint is:

```text
http://localhost:5000/api/health
```

---

## 7. Application Screenshots

Screenshots of the application will be added to the `screenshots/` directory.

### Dashboard

![JobTrack Dashboard](screenshots/dashboard.png)

### Application Management

![Job Application Management](screenshots/applications.png)

### Analytics

![JobTrack Analytics](screenshots/analytics.png)

### User Settings

![JobTrack User Settings](screenshots/settings.png)

---

## 8. AI Development Experience – Code0

Code0 was used as an AI-assisted development tool during the development of JobTrack.

It supported the development process by helping with code generation, understanding technical concepts, debugging, and improving the overall application structure.

AI assistance was used as a development aid. The generated suggestions were reviewed, integrated, and tested during project development.

---

## 9. Specific AI-Assisted Development Tasks

The following are five examples of tasks where AI assistance was used during development:

1. **React Frontend Development:** Assistance with creating dashboard components, application management interfaces, forms, and styling.

2. **Backend API Development:** Guidance in building Express routes and controllers for registration, login, and job application operations.

3. **Authentication Implementation:** Assistance with JWT authentication, bcrypt password hashing, protected routes, and user authorization.

4. **Debugging and Integration:** Assistance in identifying and resolving frontend-backend integration errors, API issues, and development environment problems.

5. **Security Improvements:** Guidance on CORS configuration, request validation, rate limiting, and secure handling of environment variables.

---

## 10. Future Enhancements

- Fully responsive mobile and tablet interface.
- Job application reminders and notifications.
- Resume and document management.
- Advanced analytics and reporting.
- Additional job search integrations.
- Live production deployment.

---

## 11. Author

**Mounika Sai**

GitHub: https://github.com/Mounika90254

Project Repository:  
https://github.com/Mounika90254/JOBTRACK

---

Developed as a full-stack web development portfolio project.
