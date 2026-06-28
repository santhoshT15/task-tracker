# Task-Tracker

This repository contains a full-stack task tracker app with a React + Vite frontend and an Express + MongoDB backend.

## Project Structure

- `client/` – React frontend built with Vite.
- `server/` – Node.js backend using Express and Mongoose.

---

## Client

The frontend is a task management UI that consumes the backend API.

### Key files

- `client/src/main.jsx` - app entry point. Mounts React and wraps the app with React Router.
- `client/src/App.jsx` - defines routes:
  - `/` -> `Home`
  - `/create` -> `CreateTask`
  - `/edit/:id` -> `EditTask`
- `client/src/context/TaskContext.jsx` - provides task state and actions through React Context.
- `client/src/services/TaskService.js` - handles HTTP requests to the API using Axios.
- `client/src/components/TaskCard.jsx` - renders a single task card.
- `client/src/components/TaskForm.jsx` - reusable form for creating and editing tasks.
- `client/src/components/TaskList.jsx` - renders the list of tasks.
- `client/src/components/NavBar.jsx` - navigation UI.
- `client/src/pages/Home.jsx` - homepage for viewing tasks and actions.
- `client/src/pages/CreateTask.jsx` - page for creating a new task.
- `client/src/pages/EditTask.jsx` - page for editing an existing task.

### How it works

1. The app loads and `TaskContextProvider` fetches tasks from the API.
2. `TaskService` sends requests to the backend endpoints.
3. Task actions such as create, update, and delete refresh the list.
4. React Router manages page navigation and edit route state.

### Environment

- `client/.env` contains `VITE_API_URL` for the backend base URL.

---

## Server

The backend provides REST APIs for task management and stores data in MongoDB.

### Key files

- `server/server.js` - application entry point.
- `server/db/db.js` - MongoDB connection logic.
- `server/models/Task.js` - Mongoose schema and model for tasks.
- `server/controllers/TaskContoller.js` - controller functions for create, read, update, and delete.
- `server/routers/TaskRoutes.js` - Express routes wired to controller handlers.

### API Endpoints

- `POST /task/create` - create a new task.
- `GET /task/get` - list all tasks.
- `PUT /task/update/:id` - update an existing task.
- `DELETE /task/delete/:id` - delete a task.

### Request payloads

Task create/update requests expect JSON with:

- `title` (string)
- `description` (string)
- `status` (Pending, InProgress, Completed)
- `priority` (Low, Medium, High)
- `dueDate` (date string)

---

## Run locally

### Backend

```bash
cd server
npm install
npm start
```

### Frontend

```bash
cd client
npm install
npm run dev
```

Make sure the frontend `VITE_API_URL` points to the running backend.

---

## Notes

- The backend uses `express.json()` to parse incoming JSON bodies.
- The task schema includes timestamps for created and updated records.
- The frontend state is managed through context so task operations refresh the UI automatically.

