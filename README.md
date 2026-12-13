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
<img src="https://github.com/user-attachments/assets/27315ee5-2bfd-429b-804a-86d35d92f77c" width="800" alt="Project Screenshot">
(<Screenshot 2026-12-13 174636.png>)

Add the screenshots to `docs/` and embed them here when captured. No hosted demo is included in this source bundle.

## AI development experience — Code0

**Important:** The following is a development log template, not a claim that Code0 was run in this environment. During your own implementation, install the required Code0 VS Code extension, perform the activities below, and replace the verification notes with what you actually observed. Do not submit unverified AI-use claims.

Suggested 4 activity records:

1. **Application understanding and architecture**
   - Prompt Code0 to explain the React → Express → MongoDB request flow and identify module boundaries.
   - Independently verify: trace `client/src/api.js` through `server/src/routes/taskRoutes.js` into the Mongoose model.
   - Outcome to record: whether its explanation matched the implemented flow and any corrections made.

2. **React component development**
   - Ask Code0 to review `TaskForm.jsx` and `TaskCard.jsx` for reusable component boundaries and accessible form controls.
   - Independently verify: create and edit tasks in the browser; check required title, keyboard focus and responsive layout.
   - Outcome to record: list the suggestions accepted/rejected and the observed UI behavior.

3. **API and database integration**
   - Ask Code0 to inspect the task schema and REST handlers for validation, invalid IDs and database failures.
   - Independently verify: send valid/invalid requests and confirm HTTP status codes and persisted MongoDB values.
   - Outcome to record: document any bug found and the exact fix.

4. **Testing and debugging**
   - Ask Code0 to propose edge cases for filtering, updating and deleting tasks, then review failing test output.
   - Independently verify: run `npm test`, inspect assertions and repeat the workflow manually.
   - Outcome to record: actual test result and any defect fixed.

## Known limitations

- No authentication or multi-user permissions; intended as a small local/demo app.
- Tasks are not assigned to users and there is no real-time collaboration.
- Date handling uses the browser's local date display; timezone-specific scheduling is out of scope.
- Production deployment requires setting environment variables and provisioning MongoDB.

## Submission checklist

- [ ] Install and use Code0; replace the activity template with truthful notes.
- [ ] Run `npm install`, `npm test`, and `npm run build`.
- [ ] Test CRUD and filters in a browser against a real MongoDB instance.
- [ ] Capture and add screenshots under `docs/`.
- [ ] Push this project to a **public** GitHub repository and replace this README's repository/demo details as appropriate.
=======
# SprintBoard
>>>>>>> 986bf6666a433b44eafc023bae414b3d37790f67
