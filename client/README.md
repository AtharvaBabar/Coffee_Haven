# Coffee Haven — Frontend

This folder contains the React frontend of the Coffee Haven full-stack coffee shop application.

## Technologies

- React.js
- Vite
- React Router DOM
- JavaScript
- CSS3
- Lucide React

## Features

- Multi-page navigation
- Dynamic coffee menu
- Search and category filters
- Shopping cart
- Customer registration and login
- Checkout and order placement
- Customer profile and order history
- Admin dashboard and management pages
- Responsive user interface

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

`http://localhost:5173`

## API Configuration

The frontend uses a centralized API configuration located at:

`src/config/api.js`

The API base URL can be configured using the `VITE_API_URL` environment variable.

If the variable is not configured, the application uses the local development backend:

`http://localhost:5000/api`

For a different environment, create a `.env` file inside the `client` folder:

```env
VITE_API_URL=https://your-backend-domain.com/api
```

Replace the example URL with your actual backend API URL.

**Note:** Environment variables prefixed with `VITE_` are exposed to the frontend. Never store passwords, database credentials, JWT secrets, or other private information in them.

## Other Commands

Build for production:

```bash
npm run build
```

Run ESLint:

```bash
npm run lint
```

Preview the production build:

```bash
npm run preview
```

## Backend

The frontend communicates with the Node.js and Express backend, which connects to MongoDB.

See the root `README.md` for complete project setup instructions.
