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

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/Khalid0981/pern-note-taking-app.git
```

Navigate to the project directory:

```bash
cd pern-note-taking-app
```

### 2. Setup the Backend

Navigate to the server directory:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the server directory.

Add your PostgreSQL connection configuration using the environment variable names expected by your backend code.

Example:

```env
PORT=5001
DATABASE_URL=your_postgresql_connection_string
```

**Important:** The actual environment variable names may differ depending on your backend implementation.

Start the backend development server:

```bash
npm run dev
```

### 3. Setup the Frontend

Open a new terminal and navigate to the client directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Vite will display the local URL in your terminal, typically:

```text
http://localhost:5173
```

Open this URL in your browser.

## 📜 Available Scripts

### Client

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite development server |
| `npm run build`   | Build the production frontend     |
| `npm run lint`    | Run ESLint                        |
| `npm run preview` | Preview the production build      |

### Server

| Command       | Description                     |
| ------------- | ------------------------------- |
| `npm run dev` | Start the backend using Nodemon |

## 🗄️ Database

This application uses PostgreSQL as its relational database.

Ensure that:

- PostgreSQL is installed and running.
- A database has been created for the application.
- The backend is configured with valid database connection credentials.
- The required database tables have been created.

Database schema and SQL initialization instructions can be added here.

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
