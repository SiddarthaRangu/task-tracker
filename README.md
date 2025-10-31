# Task Management & Insights Dashboard

A full-stack task management application designed to demonstrate proficiency in modern web development practices. The application features a clean, intuitive user interface for task management and a unique "Smart Insights" panel that provides a rule-based summary of the user's workload.

---

## ✨ Key Features

-   **Full CRUD Functionality:** Create, read, and update tasks with titles, descriptions, priorities, and due dates.
-   **Dynamic Filtering & Sorting:** Instantly filter tasks by their status (`Open`, `In Progress`, `Done`) or priority (`Low`, `Medium`, `High`). Tasks are automatically sorted by the nearest due date.
-   **Smart Insights Panel:** An "AI-like" feature that provides a dynamic, human-readable summary of your current workload, highlighting urgent tasks and priority distribution.
-   **Responsive Design:** A clean and modern UI built with Tailwind CSS that works seamlessly on desktop and mobile devices.
-   **Modular Backend:** A well-structured Node.js/Express API with a clear separation of concerns between routes and services.
-   **Robust Data Validation:** Database-level `CHECK` constraints ensure high data integrity.

---

## 🔧 Tech Stack & Architecture

### Backend

-   **Runtime:** Node.js
-   **Framework:** Express.js
-   **Database:** SQLite with `better-sqlite3` for synchronous, high-performance queries.
-   **Architecture:** Modular design separating routes (API endpoints) from services (business logic).

### Frontend

-   **Library:** React (using Hooks)
-   **Build Tool:** Vite for a fast and modern development experience.
-   **Styling:** Tailwind CSS for a utility-first, component-friendly design system.
-   **API Communication:** Native `fetch` API for interacting with the backend.

---

🚀 Getting Started
Follow these instructions to get the project up and running on your local machine.
Prerequisites
Node.js: Version 18.x or higher.
npm: Version 8.x or higher.
Installation & Setup
1. Clone the Repository
code
Bash
git clone <https://github.com/SiddarthaRangu/task-tracker>
cd task-tracker
2. Setup the Backend
Open a terminal and run the following commands from the project root:
code
Bash
# Navigate into the backend directory
cd backend

# Install dependencies
npm install

# Start the server (runs on http://localhost:3000)
npm start
Note: The backend server will automatically create the tasks.db database file on its first launch.
3. Setup the Frontend
Open a new, separate terminal and run these commands from the project root:
code
Bash
# Navigate into the frontend directory
cd frontend

# Install dependencies
npm install

# Start the Vite development server (runs on http://localhost:5173)
npm run dev
4. Access The Application
Open your web browser and navigate to http://localhost:5173. You should now see the application running!
📋 API Endpoints
The backend server exposes the following REST API endpoints under the /api prefix.
Method	Endpoint	Description
POST	/tasks	Creates a new task. Requires title, priority, and due_date in the request body.
GET	/tasks	Retrieves all tasks. Supports status and priority query parameters for filtering (e.g., ?status=Open).
PATCH	/tasks/:id	Updates an existing task. Can update status and/or priority.
GET	/insights	Retrieves a summary and statistics about the current tasks, such as open task count and items due soon.