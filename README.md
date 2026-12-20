# 📝 Note-Taking App

A full-stack note-taking application built using the **PERN Stack (PostgreSQL, Express.js, React.js, and Node.js)**. This project provides a foundation for creating and managing personal notes through a modern web interface.

## 🚀 Tech Stack

### Frontend

- **React 19** – UI development
- **Vite 8** – Frontend development and build tooling
- **Tailwind CSS 4** – Utility-first styling
- **DaisyUI 5** – UI components
- **React Router 8** – Client-side routing
- **Axios** – HTTP requests
- **Lucide React** – Icons
- **React Hot Toast** – Notifications

### Backend

- **Node.js** – JavaScript runtime
- **Express.js 5** – REST API framework
- **PostgreSQL** – Relational database
- **node-postgres (pg)** – PostgreSQL connectivity
- **dotenv** – Environment variable management
- **CORS** – Cross-origin resource sharing
- **Nodemon** – Development server auto-restart

## 📂 Project Structure

```text
pern-note-taking-app/
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── index.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## ✨ Features

- Full-stack architecture using the PERN Stack
- React-based frontend
- Express.js backend API
- PostgreSQL database integration
- HTTP requests using Axios
- Interactive UI components with DaisyUI
- Toast notifications
- Client-side routing

*Note: Update this section as you confirm the complete functionality implemented in the application.*

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (v20+)
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/Khalid0981/pern-note-taking-app.git
cd pern-note-taking-app
```

### 2. Setup the Backend

```bash
cd server
npm install
```

Copy `server/.env.example` to `server/.env` and configure your values:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/notes_db
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
```

Generate a strong `JWT_SECRET` (e.g. `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`).

Start the backend server:

```bash
npm run dev
```

The `users` and `notes` tables are created automatically on startup if they do not exist.

### 3. Setup the Frontend

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

By default, the Vite dev server proxies `/api` requests to `http://localhost:3000`. Open `http://localhost:5173` in your browser.

## 📜 Available Scripts

### Client

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite development server |
| `npm run build`   | Build the production frontend     |
| `npm run lint`    | Run ESLint                        |
| `npm run preview` | Preview the production build      |

### Server

| Command         | Description                        |
| --------------- | ---------------------------------- |
| `npm start`     | Start the production server        |
| `npm run dev`   | Start the backend using Nodemon    |

## 🗄️ Database

The server automatically initializes the `users` and `notes` tables on startup:

```sql
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS notes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
```

## 🔐 API Endpoints

- `POST /api/auth/register` – Create an account and receive a JWT
- `POST /api/auth/login` – Sign in and receive a JWT
- `GET /api/auth/me` – Get the currently authenticated user (Bearer token required)
- `GET /api/notes`, `POST /api/notes`, `GET /api/notes/:id`, `PUT /api/notes/:id`, `DELETE /api/notes/:id` – Scoped strictly to the authenticated user

## 🚢 Deployment Notes

### Backend (`server/`)
- **Start command:** `npm start`
- **Health check:** `GET /api/health`
- **Environment variables:**
  - `DATABASE_URL` – PostgreSQL connection string (SSL is automatically enabled in production for non-localhost hosts; override with `DB_SSL=true|false`)
  - `JWT_SECRET` – Required secret for signing JWTs (must be at least 32 characters in production)
  - `JWT_EXPIRES_IN` – Optional token lifetime (defaults to `7d`)
  - `NODE_ENV=production`
  - `CLIENT_URL` – Allowed frontend origin(s), comma-separated (e.g. `https://your-app.vercel.app`)
  - `PORT` – Provided automatically by most hosts (defaults to `3000`)

### Frontend (`client/`)
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:**
  - `VITE_API_URL` – Full backend API URL including `/api` (e.g. `https://your-api.onrender.com/api`)
- **SPA routing:** Configure your static host to rewrite all routes to `/index.html` so direct visits to `/create` and `/note/:id` do not 404.

## 🖥️ Screenshots

Screenshots of the application will be added here.


## 🔮 Future Improvements

- User authentication and authorization
- Enhanced note organization
- Search and filtering
- Improved responsive UI
- Deployment to a cloud platform

## 👨‍💻 Author

**Muhammad Khalid**

Aspiring Software Engineer

- GitHub: [Khalid0981](https://github.com/Khalid0981)

## 📄 License

This project is licensed under the MIT License.
