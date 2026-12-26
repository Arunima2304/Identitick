
# IdentiTick 🛡️✨

**IdentiTick** is a modern web application for secure and seamless user authentication and management. It combines a sleek React frontend with a robust Node.js + Express backend, making user registration, login, and profile management secure and easy! 🔐

---

## 🚀 Tech Stack

- **Frontend:** React.js ⚛️, Vite ⚡, Tailwind CSS 🎨, React Router DOM 🧭
- **Backend:** Node.js 🟢, Express.js 🚂
- **Database:** MongoDB 🍃 with Mongoose
- **Authentication:** JWT 🔑, bcrypt 🔒
- **Tools & Utilities:** Axios 🌐, dotenv 🌱, Nodemon 🔄, CORS 🌏

---

## ✨ Features

- 📝 User Registration & Login
- 🔒 Secure Password Hashing with bcrypt
- 🛡️ JWT-based Authentication
- 💾 MongoDB Database Integration
- 🌐 RESTful API Endpoints for User Management
- 👤 Secure User Profile Management
- 🔐 Protected Routes for Authenticated Users

---

## 🏗️ System Architecture

IdentiTick follows a client-server architecture. The React frontend communicates with the Express backend through REST APIs. The backend handles authentication, validates requests, and interacts with MongoDB using Mongoose.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios HTTP Requests]
    C --> D[Node.js and Express Backend]

    D --> E[Authentication Middleware]
    D --> F[User API Routes]

    F --> G[bcrypt Password Hashing]
    F --> H[JWT Token Generation]
    F --> I[Mongoose]

    I <--> J[(MongoDB Database)]

    H --> K[Authentication Response]
    K --> B
```

---

## 🔄 How It Works

### 1. User Registration

A new user submits registration details through the React frontend. The backend validates the input, hashes the password using bcrypt, and stores the user information in MongoDB.

```mermaid
flowchart TD
    A[User Opens Registration Page] --> B[Enter User Details]
    B --> C[Submit Registration Form]
    C --> D[Axios API Request]
    D --> E[Express Registration Route]
    E --> F[Validate User Details]
    F --> G{Valid Input?}

    G -->|No| H[Return Validation Error]
    G -->|Yes| I[Hash Password using bcrypt]

    I --> J[Save User in MongoDB]
    J --> K[Registration Successful]
    K --> L[Send Response to Frontend]
```

### 2. User Login

During login, the backend retrieves the registered user's information and compares the submitted password with the stored password hash using bcrypt.

If the credentials are valid, a JWT is generated and returned to the frontend.

```mermaid
flowchart TD
    A[User Opens Login Page] --> B[Enter Email and Password]
    B --> C[Send Login Request]
    C --> D[Express Login Route]
    D --> E[Find User in MongoDB]
    E --> F{User Exists?}

    F -->|No| G[Return Authentication Error]
    F -->|Yes| H[Compare Password using bcrypt]

    H --> I{Password Valid?}
    I -->|No| G
    I -->|Yes| J[Generate JWT]
    J --> K[Return Authentication Response]
    K --> L[Frontend Receives Token]
```

### 3. JWT Authentication

IdentiTick uses JSON Web Tokens to authenticate users and protect restricted API endpoints.

The frontend sends the JWT with requests to protected routes. Authentication middleware verifies the token before allowing access.

```mermaid
flowchart TD
    A[User Requests Protected Resource] --> B[Frontend Sends API Request]
    B --> C[Attach JWT to Request]
    C --> D[Express Authentication Middleware]
    D --> E[Verify JWT]

    E --> F{Token Valid?}
    F -->|No| G[Return 401 Unauthorized]
    F -->|Yes| H[Allow Access]
    H --> I[Execute Protected Controller]
    I --> J[Return Requested Data]
```

### 4. Database Interaction

MongoDB stores user information, while Mongoose provides the schema and data interaction layer.

```mermaid
flowchart TD
    A[Frontend API Request] --> B[Express Controller]
    B --> C[Mongoose Model]
    C --> D[(MongoDB Database)]

    D --> E[Query Result]
    E --> C
    C --> B
    B --> F[JSON Response]
    F --> A
```

---

## 🔐 Authentication Workflow

The overall authentication process combines registration, password hashing, login verification, and JWT-based authorization.

```mermaid
flowchart TD
    A[Start] --> B{Existing User?}

    B -->|No| C[Register Account]
    C --> D[Hash Password]
    D --> E[Store User in MongoDB]

    B -->|Yes| F[Login]
    E --> F

    F --> G[Verify Credentials]
    G --> H{Valid Credentials?}

    H -->|No| I[Show Error]
    H -->|Yes| J[Generate JWT]

    J --> K[Authenticated User]
    K --> L[Access Protected Routes]
```

---

## 🛠️ Getting Started

### Prerequisites

- Node.js installed 🟢
- MongoDB instance running 🍃
- Git installed 🐙

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd IdentiTick
```

### 2. Install Dependencies

Install the dependencies for the frontend and backend separately.

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the backend directory and configure the required environment variables.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### 4. Start the Backend

```bash
cd backend
npm run dev
```

### 5. Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Open the local URL displayed by Vite in your browser.

---

## 📡 API Communication

The frontend communicates with the backend through RESTful API endpoints using Axios.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |
| GET | `/api/user/profile` | Retrieve user profile (if implemented) |

*Note: Update the endpoint paths to match your actual backend routes.*

---

## 🔒 Security Implementation

- **bcrypt:** Hashes passwords before storing them.
- **JWT:** Provides token-based authentication.
- **Authentication Middleware:** Protects restricted API routes.
- **dotenv:** Keeps sensitive configuration in environment variables.
- **CORS:** Controls cross-origin access to backend resources.

---

## 🔮 Future Improvements

- 📧 Email verification during registration.
- 🔑 Forgot password and password reset functionality.
- 🔐 Refresh token implementation.
- 👥 Role-based access control.
- 👤 Enhanced user profile management.
- 🛡️ Two-factor authentication (2FA).

---

## 👥 Project

**IdentiTick** – A secure and modern user authentication and management application built using the MERN stack.

---
