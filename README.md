# ☕ Coffee Haven — Full-Stack Coffee Shop Application

Coffee Haven is a full-stack coffee shop web application built as part of my Full Stack Web Development learning journey.

The project evolved from a simple responsive landing page into a multi-page application with customer authentication, dynamic menu management, shopping cart, order placement, and an admin dashboard.

## ✨ Features

### Customer Features

- Responsive, multi-page user interface.
- Dynamic menu fetched from MongoDB.
- Menu search and category filtering.
- Persistent shopping cart.
- Customer registration and login.
- JWT-based authentication.
- Checkout and order placement.
- Guest and authenticated customer checkout.
- Personal order history.
- Customer profile management.
- Password change functionality.
- Contact form with messages stored in MongoDB.

### Admin Features

- Admin dashboard with statistics and recent orders.
- Order management and status updates.
- Product management (add, edit and delete).
- Customer message management.
- Customer management and search.
- Customer details and order history.
- Protected admin routes and API endpoints.

## 🛠️ Built With

### Frontend

- React.js
- Vite
- React Router DOM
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

### Development Tools

- Visual Studio Code
- Git and GitHub
- Postman
- MongoDB Compass

## 📂 Project Structure

```text
Coffee_Haven/
│
├── client/                         # React frontend
│   ├── public/
│   │   ├── images/
│   │   └── favicon.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── eslint.config.js
│   └── vite.config.js
│
├── server/                         # Node.js and Express backend
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seedMenu.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

**Note:** The `server/.env` file is created locally and is intentionally excluded from version control.

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/AtharvaBabar/Coffee_Haven.git
cd Coffee_Haven
```

### 2. Set Up the Backend

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/coffee_haven
JWT_SECRET=your_private_random_secret
CLIENT_URL=http://localhost:5173
```

Replace the JWT secret with a strong, randomly generated private value. Never commit your `.env` file or share its contents.

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open a second terminal from the project root:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the local URL shown by Vite, usually:

`http://localhost:5173`

### 4. MongoDB

Make sure your local MongoDB service is running before starting the backend.

The application uses the `coffee_haven` database.

## 🔐 Authentication and Authorization

- Customer passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected routes restrict access to authenticated users.
- Admin-only endpoints verify administrator permissions.
- Customer and administrator functionality is separated.

## 📡 Main API Routes

| Route          | Purpose                                    |
| -------------- | ------------------------------------------ |
| `/api/auth`    | Registration and login                     |
| `/api/users`   | Customer profile and password management   |
| `/api/menu`    | Menu retrieval                             |
| `/api/orders`  | Order placement and customer order history |
| `/api/contact` | Contact form submissions                   |
| `/api/admin`   | Admin dashboard and management operations  |

## 🧠 What I Learned

Through this project, I gained practical experience with:

- Building multi-page applications using React.
- Managing application state using React Context.
- Implementing client-side routing.
- Creating REST APIs using Express.js.
- Connecting a backend to MongoDB using Mongoose.
- Designing database models and relationships.
- Implementing authentication using JWT.
- Hashing passwords securely with bcryptjs.
- Building protected customer and admin functionality.
- Performing CRUD operations.
- Handling API requests and errors.
- Testing APIs using Postman.
- Using Git branches and commits to manage development.

## 🔮 Future Improvements

Potential future enhancements include:

- Online payment gateway integration.
- Email notifications for orders.
- Improved automated testing.
- Production deployment.
- Additional performance and security improvements.

## 👨‍💻 Author

**Atharva Babar**

- GitHub: https://github.com/AtharvaBabar

## 📝 Project History

Coffee Haven has evolved through multiple versions:

- **v1.0:** Initial responsive coffee shop landing page.
- **v2.0:** Improved frontend with dark mode, animations, form validation and additional interactions.
- **v3.0:** Full-stack MERN application with customer authentication, dynamic menu, ordering system and admin dashboard.

[View the v2.0 Live Demo](https://atharvababar.github.io/Coffee_Haven/)

_Note: The live demo above represents the earlier static v2.0 version, not the full-stack v3.0 application._

---

Built with curiosity, consistency and a passion for learning web development.
