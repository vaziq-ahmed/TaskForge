# TaskForge 🚀
### Smart Task & Project Management Web Application

TaskForge is a full-stack productivity web application designed to help individuals and teams efficiently manage tasks, organize projects, and track productivity. The platform provides a modern task management workflow with authentication, real-time updates, drag-and-drop task organization, and analytics.

This project demonstrates modern full-stack development using **React, TypeScript, Flask, and SQL-based database management**.

---

# 📌 Features

## 🔐 Authentication System
- Secure user registration and login
- JWT-based authentication
- Protected routes for authenticated users
- Persistent login sessions

---

## 📁 Project Management
- Create and manage multiple projects
- Organize tasks within specific projects
- Edit or delete projects
- Structured workspace for better productivity

---

## ✅ Task Management
- Create tasks with titles and descriptions
- Edit and update task information
- Delete completed or unnecessary tasks
- Assign tasks to projects
- Track task progress and completion status

---

## 📌 Subtasks
- Break large tasks into smaller subtasks
- Track progress of subtasks individually
- Improve task organization and workflow management

---

## 📋 Kanban Board
Interactive drag-and-drop task management using a Kanban board.

Columns include:
- **To Do**
- **In Progress**
- **Completed**

Features:
- Drag and drop tasks between columns
- Real-time task state updates
- Visual workflow management

---

## 📊 Productivity Analytics
A dashboard providing insights into productivity.

Includes:
- Task completion statistics
- Productivity charts
- Performance insights
- Weekly task progress visualization

---

## 🔔 Notification System
- User notifications for task updates
- Toast notifications for actions such as:
  - Task created
  - Task updated
  - Task deleted

---

## ⚡ Real-Time Updates
Real-time communication between frontend and backend using WebSockets.

Enables:
- Instant updates to tasks
- Collaborative-ready architecture
- Future support for team collaboration

---

# 🏗 System Architecture
Frontend (React + TypeScript)
|
| HTTP Requests (Axios)
|
Backend API (Flask)
|
| ORM Layer
|
Database (SQLite / SQL Database)


---

# 🧰 Technology Stack

## Frontend

| Technology | Purpose |
|------------|--------|
| React 18 | User Interface |
| TypeScript | Type safety and maintainability |
| Vite | Fast development build tool |
| Tailwind CSS | Modern UI styling |
| React Router | Application routing |
| Zustand | Global state management |
| Axios | API communication |
| Recharts | Data visualization |
| @dnd-kit | Drag and drop functionality |
| Lucide React | Icon library |
| React Toastify | Notification system |

---

## Backend

| Technology | Purpose |
|------------|--------|
| Python 3 | Backend programming language |
| Flask | Web application framework |
| Flask-SQLAlchemy | ORM for database management |
| Flask-JWT-Extended | Secure authentication |
| Flask-SocketIO | Real-time communication |
| Flask-CORS | Cross-origin resource sharing |

---

## Database

| Technology | Purpose |
|------------|--------|
| SQLite | Lightweight database for development |

The database stores:

- Users
- Projects
- Tasks
- Subtasks
- Notifications

---

# 📂 Project Structure
taskforge
│
├── backend
│ ├── app.py
│ ├── config.py
│ ├── models
│ ├── routes
│ ├── services
│ └── requirements.txt
│
├── frontend
│ ├── src
│ │ ├── components
│ │ ├── pages
│ │ ├── store
│ │ ├── services
│ │ ├── hooks
│ │ └── utils
│ │
│ ├── package.json
│ └── vite.config.ts
│
├── README.md
└── .gitignore


---

# ⚙️ Installation & Setup Guide

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/vaziq-ahmed/TaskForge.git
cd taskforge

cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python app.py

Backend will start at:
http://localhost:5000

## Frontend Setup

cd frontend

npm install

npm run dev

Frontend will start at:
http://localhost:3000

🔗 Connecting Frontend and Backend

The frontend communicates with the backend using Axios API calls.

Ensure backend is running before starting the frontend.

📊 Example Workflow

User registers or logs in

User creates a project

User adds tasks within the project

Tasks are organized using Kanban board

User tracks productivity through analytics dashboard

🚀 Future Improvements

Possible enhancements include:

Team collaboration

Task assignment to multiple users

Calendar integration

AI task suggestions

Email notifications

Mobile responsive improvements

Deployment to cloud infrastructure

👨‍💻 Author

Vaziq Ahmed