<<<<<<< HEAD
# Frigga-assessment — MERN Task Manager

A lightweight task board for individuals and small teams. Frigga-assessment solves the everyday problem of losing track of work by keeping tasks, priorities, due dates and progress in one searchable place.

## Features

- Create, view, edit and delete tasks (full CRUD).
- Track status: To do, In progress, Done.
- Set priority, due date and optional description.
- Search by task title/description and filter by status or priority.
- Dashboard counts for total, active and completed work.
- Responsive React interface with loading, empty and error states.
- Server-side validation, consistent API errors and MongoDB indexes.

## Stack

- MongoDB + Mongoose
- Node.js + Express
- React 18 + Vite
- Vanilla CSS; Fetch API
- Node test runner + Supertest + mongodb-memory-server

## Architecture

```text
client/ (React SPA)
  src/
    components/  TaskForm, TaskCard
    App.jsx      state, filters, API workflows
    api.js       HTTP client
server/
  src/
    config/      database connection
    models/      Task schema
    routes/      REST endpoints
    middleware/  not-found + error handler
    app.js       Express app
    server.js    process startup
  tests/         API integration tests
```

The browser talks to the Express REST API under `/api/tasks`. Express validates request data, Mongoose persists documents, and JSON responses flow back to React.

## Requirements

- Node.js 20+
- npm 10+
- MongoDB local instance, or a MongoDB Atlas connection string

## Install and run

1. Clone this repository and enter its directory.
2. Install all workspace dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example` to `.env` in the project root and set `MONGODB_URI`.
4. Start MongoDB locally (if using a local database).
5. Start frontend and backend together:

   ```bash
   npm run dev
   ```

6. Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

For a production frontend build, run `npm run build`. Then run `npm start` from the root (the API serves the built `client/dist` directory when it exists).

## API reference

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks; supports `q`, `status`, `priority` query filters |
| GET | `/api/tasks/:id` | Fetch one task |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/health` | Health check |

Example create body:

```json
{
  "title": "Prepare project demo",
  "description": "Review the main user flow",
  "status": "in-progress",
  "priority": "high",
  "dueDate": "2026-12-20"
}
```

## Testing

Run:

```bash
npm test
```

The API integration tests use an ephemeral in-memory MongoDB instance, so they do not modify your development database. Tests cover task creation, validation, filtering, update and deletion.

## Screenshots / demo

Run the application locally and capture:
Home Page
<img src="https://github.com/user-attachments/assets/eb792bbc-47e8-4a7e-863c-7bd5adadb819" width="800" alt="Project Screenshot 2">

Adding Task
<img src="https://github.com/user-attachments/assets/27315ee5-2bfd-429b-804a-86d35d92f77c" width="800" alt="Project Screenshot">
=======
# SprintBoard
>>>>>>> 986bf6666a433b44eafc023bae414b3d37790f67
