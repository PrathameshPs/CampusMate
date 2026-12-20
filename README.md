# CampusMate – Student Task Manager

CampusMate is a web-based student productivity and task management application designed to help students organize assignments, manage academic projects, track deadlines, and monitor their daily progress through a simple and intuitive dashboard.

## Features

- **Task Management:** Create, update, and delete tasks.
- **Task Tracking:** Mark tasks as pending or completed.
- **Priority Management:** Organize tasks based on priority.
- **Deadline Tracking:** Monitor upcoming and overdue tasks.
- **Search Functionality:** Search tasks by title or subject.
- **Dashboard:** View total, pending, completed, and overdue tasks.
- **Task Filtering:** Filter tasks based on their status.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- npm

## Project Structure

```text
CampusMate/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── models/
│   │   │   └── Task.js
│   │   ├── routes/
│   │   │   └── tasks.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/PrathameshPs/CampusMate.git
cd CampusMate
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

Configure your MongoDB Atlas connection using the provided `.env.example` file. Create a local `.env` file and enter your database connection details.

### 3. Start Backend Server

```bash
npm run dev
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### 5. Start Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.
## 📸 Application Screenshots

### 1. CampusMate Dashboard
![CampusMate Dashboard](screenshots/dashboard.png.png)

### 2. Task Management
![Task List](screenshots/task-list.png.png)

### 3. Add New Task
![Add Task](screenshots/add-task.png.png)

### 4. Task Created Successfully
![Task Created](screenshots/task-created.png.png)

### 5. Search Tasks
![Search Tasks](screenshots/search-task.png.png)
## Database

CampusMate uses MongoDB Atlas to store task information. Configure your database connection securely through environment variables.

## Future Enhancements

- Student authentication and registration.
- User-specific task management.
- Calendar integration.
- Email and deadline notifications.
- Academic progress analytics.
- Responsive mobile experience.

## Author

**Prathamesh Lad**

B.E. Artificial Intelligence and Data Science Engineering

GitHub: [@PrathameshPs](https://github.com/PrathameshPs)

---

*CampusMate – Make every day count.*