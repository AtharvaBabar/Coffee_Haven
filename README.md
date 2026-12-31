
# ☕ Coffee Haven — Full-Stack MERN Application

![Version](https://img.shields.io/badge/version-3.0-blue)
![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-API-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![Deployment](https://img.shields.io/badge/deployment-live-brightgreen)

Coffee Haven is a responsive, full-stack coffee shop web application built using the MERN stack (MongoDB, Express.js, React.js and Node.js).

The application provides a complete coffee ordering experience, including customer authentication, dynamic menu browsing, shopping cart, checkout, order tracking and an administrative dashboard.

Developed as part of my Full Stack Web Development learning journey, Coffee Haven evolved from a simple static website into a deployed full-stack application.

## 🌐 Live Demo

**[Visit Coffee Haven v3.0](https://coffee-haven-35u.pages.dev/)**

- Frontend: [Cloudflare Pages](https://coffee-haven-35u.pages.dev/)
- Backend API: [Render](https://coffee-haven-api-1fp4.onrender.com/)
- Database: MongoDB Atlas

> The backend is hosted on Render's free plan. The initial API request may take longer if the server is inactive.

> This application is a portfolio demonstration project. Orders are for demonstration purposes only and do not involve real payments or deliveries.

## ✨ Features

## 📸 Project Screenshots

### Customer Experience

| Homepage | Coffee Menu |
| :---: | :---: |
| ![Homepage](screenshots/home.png) | ![Coffee Menu](screenshots/menu.png) |
| **Shopping Cart** | **Checkout** |
| ![Shopping Cart](screenshots/cart.png) | ![Checkout](screenshots/checkout.png) |

### Administration

| Admin Dashboard | Product Management |
| :---: | :---: |
| ![Admin Dashboard](screenshots/admin-dashboard.png) | ![Product Management](screenshots/admin-products.png) |

### Order History and Mobile Experience

| My Orders | Mobile Homepage |
| :---: | :---: |
| <img src="screenshots/my-orders.png" alt="My Orders" width="500"> | <img src="screenshots/mobile-home.png" alt="Mobile Homepage" width="220"> |

### Customer Features

- Responsive, multi-page user interface.
- Dynamic coffee menu fetched from MongoDB.
- Menu search and category filtering.
- Persistent shopping cart using localStorage.
- Product quantity and cart management.
- Customer registration, login and logout.
- JWT-based authentication.
- Guest and authenticated customer checkout.
- Order placement and confirmation.
- Personal order history and status tracking.
- Customer profile management.
- Password change functionality.
- Contact form with messages stored in MongoDB.

### Admin Features

- Protected administrative dashboard.
- Dashboard statistics and recent orders.
- Order management and status updates.
- Product management (add, edit and delete).
- Customer message management.
- Customer management and search.
- Customer details and order history.
- Role-based access control.

### User Interface

- Responsive desktop, tablet and mobile layouts.
- Mobile-friendly navigation.
- Initial loading screen.
- Back-to-top functionality.
- Loading, success and error feedback.
- Form validation.

## 🛠️ Technology Stack

### Frontend

- React.js
- Vite
- React Router DOM
- React Context API
- JavaScript
- HTML5
- CSS3
- Lucide React

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- CORS
- express-rate-limit

### Deployment

- Cloudflare Pages — Frontend hosting
- Render — Backend API hosting
- MongoDB Atlas — Cloud database
- GitHub — Source code and version control

### Development Tools

- Visual Studio Code
- Git and GitHub
- Postman
- MongoDB Compass

## 🏗️ Application Architecture

```mermaid
flowchart TD
    A[Customer / Administrator] --> B[React Frontend]
    B -->|REST API Requests| C[Node.js + Express.js Backend]
    C -->|Mongoose| D[(MongoDB Atlas)]
    D --> C
    C -->|JSON Responses| B

    subgraph Frontend Hosting
        B
    end

    subgraph Backend Hosting
        C
    end
```

The React frontend is hosted on Cloudflare Pages and communicates with the Express REST API hosted on Render. The backend handles authentication, business logic, validation and database operations using MongoDB Atlas.

## 📂 Project Structure

```text
Coffee_Haven/
│
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── config/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── eslint.config.js
│   └── vite.config.js
│
├── server/                 # Express backend
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── seedMenu.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

The `server/.env` file contains private environment variables and is intentionally excluded from version control.

## 🚀 Getting Started

Follow these instructions to run Coffee Haven locally.

### Prerequisites

- Node.js (version 20 or later)
- npm
- MongoDB Community Server or MongoDB Atlas
- Git

### 1. Clone the Repository

```bash
git clone -b v3.0-development https://github.com/AtharvaBabar/Coffee_Haven.git
cd Coffee_Haven
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `server` directory using the provided `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/coffee_haven
JWT_SECRET=your_private_random_secret
CLIENT_URL=http://localhost:5173
```

Generate a strong JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Replace the placeholder JWT secret with the generated value.

Make sure your local MongoDB service is running. Alternatively, configure `MONGO_URI` with your own MongoDB Atlas connection string.

Never commit or publicly share your `.env` file.

### 4. Seed the Coffee Menu

From the `server` directory, run:

```bash
npm run seed
```

This inserts or updates the six initial coffee products without creating duplicate products during normal repeated runs.

### 5. Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 6. Install Frontend Dependencies

Open a second terminal from the project root:

```bash
cd client
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

The frontend uses the local backend API by default.

To configure a different backend URL, create a `.env` file inside the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### 8. Administrator Setup

Customer accounts are assigned the `customer` role by default.

To configure an administrator in your own local development database:

1. Register a new account.
2. Open the `coffee_haven` database.
3. Locate the account in the `users` collection.
4. Change its `role` from `customer` to `admin`.
5. Log out and log in again.

Administrator credentials are not included in the repository.

## 🔐 Security and Authentication

- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected customer routes.
- Role-based administrator authorization.
- Server-side administrator permission verification.
- Server-side input validation.
- API rate limiting for authentication, contact submissions and order placement.
- Environment-based CORS configuration.
- Sensitive configuration stored in environment variables.
- Server-side order price and total calculations.
- Token invalidation following password changes.

## 📡 Main API Routes

| Route | Purpose |
| --- | --- |
| `/` | API welcome response |
| `/api/auth` | Customer registration and login |
| `/api/users` | Profile and password management |
| `/api/menu` | Menu retrieval, search and filtering |
| `/api/orders` | Order placement and customer order history |
| `/api/contact` | Contact form submissions |
| `/api/admin` | Administrative dashboard and management operations |

## ☁️ Production Deployment

| Component | Platform |
| --- | --- |
| Frontend | Cloudflare Pages |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

The production frontend uses the `VITE_API_URL` build-time environment variable to communicate with the deployed backend.

The backend uses environment variables for database connectivity, JWT authentication and permitted frontend origins.

Production credentials are managed through the respective hosting platforms and are not stored in the repository.

## 🧪 Testing and Validation

The application has undergone local and production testing covering:

- Customer registration and authentication.
- Menu retrieval, search and filtering.
- Shopping cart operations.
- Guest and authenticated checkout.
- Order placement and order history.
- Customer profile and password management.
- Contact form submissions.
- Administrator dashboard and management operations.
- Protected routes and authorization.
- API input validation and rate limiting.
- Responsive layouts.
- Frontend production build and ESLint checks.

### Frontend Quality Checks

From the `client` directory:

```bash
npm run lint
npm run build
```

## 🧠 What I Learned

Through this project, I gained practical experience with:

- Building responsive, multi-page React applications.
- Managing global application state using React Context.
- Implementing client-side routing.
- Developing REST APIs using Express.js.
- Connecting applications to MongoDB using Mongoose.
- Designing database models and relationships.
- Implementing authentication and role-based authorization.
- Performing CRUD operations.
- Handling API requests, validation and errors.
- Implementing API security and rate limiting.
- Testing frontend and backend functionality.
- Managing source code using Git and GitHub.
- Configuring environment variables.
- Deploying and maintaining a full-stack application.
- Troubleshooting production deployment issues.

## 🔮 Future Improvements

- Online payment gateway integration.
- Email notifications for orders.
- Product ratings and reviews.
- Advanced dashboard analytics.
- Automated unit and integration testing.
- CI/CD workflow improvements.
- Additional performance, accessibility and security enhancements.

## 📝 Project History

Coffee Haven has evolved through multiple versions:

| Version | Description |
| --- | --- |
| v1.0 | Initial responsive coffee shop landing page built using HTML and CSS. |
| v2.0 | Enhanced frontend with JavaScript, dark mode, animations, form validation and additional interactions. |
| v3.0 | Deployed full-stack MERN application with customer authentication, dynamic menu, shopping cart, ordering system and administrative dashboard. |

### Previous Version

[View Coffee Haven v2.0](https://atharvababar.github.io/Coffee_Haven/)

The previous demo represents the earlier static frontend version of the project.

### Current Version

[View Coffee Haven v3.0](https://coffee-haven-35u.pages.dev/)

## 👨‍💻 Author

**Atharva Babar**

- GitHub: [AtharvaBabar](https://github.com/AtharvaBabar)

---

Built with curiosity, consistency and a passion for learning web development.
