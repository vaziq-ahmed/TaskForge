# SmartTask

SmartTask is a modern, full-stack productivity web application that provides seamless project management, real-time Kanban boards, and productivity analytics. 

## Tech Stack
* **Frontend:** React, TypeScript, Vite, Tailwind CSS, ShadCN UI, Zustand, dnd-kit, Recharts, Socket.IO Client.
* **Backend:** Python, Flask, SQLAlchemy, Flask-JWT-Extended, Flask-SocketIO.
* **Database:** SQLite (Default for development) / MySQL (Production equivalent planned).

## Features
1. **Authentication:** Secure JWT-based Login and Registration.
2. **Dashboard:** Unified overview of recent tasks, project progress, and productivity statistics.
3. **Projects:** Manage multiple workspaces and track progress visually.
4. **Kanban Board:** Drag-and-drop task management powered by `dnd-kit`.
5. **Real-time Collaboration:** Task states sync instantly across different browser sessions using `Socket.IO`.
6. **Analytics:** Visual charts for task completion and productivity streaks using `Recharts`.
7. **Modern UI:** Responsive, accessible, and stunning design styled with `TailwindCSS` and `Lucide React` icons.

---

## Local Development Setup

### 1. Backend Setup

Open a terminal and navigate to the backend directory:
```bash
cd backend
```

Create a virtual environment:
```bash
python -m venv venv
```

Activate the virtual environment:
* Windows: `.\\venv\\Scripts\\activate`
* macOS/Linux: `source venv/bin/activate`

Install dependencies:
```bash
pip install -r requirements.txt
```
*(If requirements.txt does not exist, install manually: `pip install Flask SQLAlchemy Flask-JWT-Extended Flask-SocketIO Flask-Mail python-dotenv cryptography pymysql`)*

Run the Flask server:
```bash
python run.py
```
*The backend runs on `http://localhost:5000`*

### 2. Frontend Setup

Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

Install NPM packages:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```
*The frontend runs on `http://localhost:3000`*

---

## Next Steps / Production Readiness
- **Database:** Migrate the `sqlite:///smarttask.db` inside `backend/config/settings.py` to a production MySQL URI.
- **Environment Variables:** Extract JWT secrets and Database URIs into a `.env` file for security.
- **WebSockets:** Use a message queue (like Redis or RabbitMQ) in production when scaling Socket.IO across multiple workers.
