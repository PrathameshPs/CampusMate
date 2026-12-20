# CampusMate — Campus Task Manager

A lightweight student task planner built with the MERN stack. CampusMate helps students organise assignments, projects and study deadlines in one place. Users can create, view, edit, complete, search, filter and delete tasks, while a dashboard summarises their workload.

## Features

- Create tasks with title, description, subject, due date and priority.
- Edit task details and mark tasks as pending or completed.
- Delete tasks with a confirmation step.
- Search by task title or subject; filter by status.
- Dashboard cards for total, pending, completed and overdue tasks.
- Responsive React interface with form validation and clear error states.
- Express REST API, Mongoose schema validation and centralized error handling.

## Technology

- MongoDB — document database
- Express.js — REST API framework
- React.js — frontend UI
- Node.js — JavaScript runtime
- Vite, Mongoose, express-validator, Lucide React

## Architecture

```text
campus-task-manager/
├── client/
│   └── src/
│       ├── App.jsx          # UI, state and API workflows
│       ├── main.jsx         # React entry point
│       └── styles.css       # Responsive styling
└── server/
    └── src/
        ├── index.js         # Express app, DB connection and errors
        ├── models/Task.js   # Mongoose task schema
        └── routes/tasks.js  # Task REST endpoints and validation
```

React calls the Express API using `fetch`. Express validates requests and uses Mongoose to read and write task documents in MongoDB.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | List tasks; supports `status` and `search` query parameters |
| GET | `/api/tasks/stats` | Dashboard counts |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields/status |
| DELETE | `/api/tasks/:id` | Delete a task |

## Setup and installation

### Prerequisites

- Node.js 18 or later and npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Git

### 1. Configure the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and set the connection string:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/campus_task_manager
CLIENT_ORIGIN=http://localhost:5173
```

For MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string. Keep `.env` private; it is ignored by Git.

### 2. Configure the frontend

```bash
cd ../client
npm install
```

Optionally create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run the app

Open two terminals from the project root.

Terminal 1:

```bash
cd server
npm run dev
```

Terminal 2:

```bash
cd client
npm run dev
```

Open `http://localhost:5173`. The API runs at `http://localhost:5000`.

Alternatively, from the root run `npm install`, `npm run install:all`, then `npm run dev`.

## Testing and debugging checklist

Run these workflows manually after starting MongoDB and both servers:

1. Open the app and verify the empty state and dashboard counts.
2. Create a valid task; confirm it appears and the total/pending counts update.
3. Try a title shorter than 3 characters; the browser should block submission.
4. Edit the task title/subject and verify the changes persist after refresh.
5. Mark the task complete and pending; verify the status filter and counts.
6. Search by title and subject; clear the search and verify the full list returns.
7. Delete a task and verify it no longer appears.
8. Stop MongoDB or the API and verify the interface displays a connection/error message.
9. Call `GET /api/health` and inspect API responses in the browser or Postman.

Backend validation is enforced by `express-validator` and the Mongoose schema. There is no automated test suite included in this starter; the checklist above is the manual smoke-test plan. Add automated API tests (for example, Vitest/Supertest) before production use.

## Code0 AI development experience

The task requires using the [Code0 VS Code extension](https://marketplace.visualstudio.com/items?itemName=frigga.code0). Open this repository in VS Code, install/enable Code0, and use it during the activities below. **Do not submit this section as completed until you have actually run the prompts and independently checked the results.** Replace the bracketed evidence with your real observations or screenshots.

| Activity | Example Code0 task/prompt | What to independently verify | Final outcome / evidence |
|---|---|---|---|
| 1. Understand project structure | “Explain the React-to-Express request flow and identify the responsibilities of each source file.” | Trace `App.jsx` requests to the matching Express route and Mongoose model. | [Add what Code0 explained and screenshot/reference.] |
| 2. Build API validation | “Review the task create/update routes and suggest robust validation for title, priority, status and due date.” | Send valid and invalid requests; check HTTP status and response body. | [Add verified result and screenshot/reference.] |
| 3. MongoDB integration | “Review the Task Mongoose schema and the API database operations for consistency.” | Create/update/delete a task and confirm persisted documents in MongoDB. | [Add verified result and screenshot/reference.] |
| 4. Debugging | “Inspect the frontend API error handling and identify likely failures when the backend is unavailable.” | Stop the API and confirm a useful error appears; restart and retry. | [Add verified result and screenshot/reference.] |
| 5. Refactoring/testing | “Review the task component for maintainability and propose edge-case tests for the main workflows.” | Run the smoke-test checklist and reject any suggestion that breaks working behaviour. | [Add verified result and screenshot/reference.] |

In the final submission, briefly state which Code0 suggestions you accepted/rejected and why. Include genuine screenshots of the Code0 interaction and your own verification.

## Screenshots / demo

Add screenshots after running the application locally. Suggested captures:

- `docs/screenshots/dashboard.png` — dashboard with sample tasks
- `docs/screenshots/create-task.png` — create/edit task form
- `docs/screenshots/filtered-tasks.png` — status filter/search result

A short screen recording can be linked here: `[Add demo URL]`.

## Known limitations

- No user accounts or authentication; all tasks share the configured database.
- No pagination or server-side rate limiting.
- No automated test suite is included; use the manual checklist above.
- CORS is configured for one frontend origin via `CLIENT_ORIGIN`.
- This is an educational project starter, not a production-ready multi-user service.

## GitHub submission

Create a **public** repository named `campusmate-task-manager`, then from this folder run:

```bash
git init
git add .
git commit -m "Build CampusMate MERN task manager"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/campusmate-task-manager.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. Verify the repository visibility is Public and the README renders correctly before sharing the URL.
