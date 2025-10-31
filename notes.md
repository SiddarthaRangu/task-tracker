# Design and Rationale Documentation

This document describes the architectural decisions and design choices implemented in the Task Management application.

---

## 1. Backend Architecture: Separation of Concerns

The backend follows a layered architecture pattern, dividing responsibilities between **Routes** and **Services** for improved maintainability and scalability.

### Routes Layer (`src/routes/`)
- Handles HTTP request/response lifecycle
- Defines API endpoints and URL structure
- Performs input validation on incoming requests
- Returns appropriate HTTP status codes and response payloads
- Contains no database operations or business logic

### Services Layer (`src/services/`)
- Encapsulates all business logic and data operations
- Directly interacts with the database layer
- Provides reusable functions that are framework-agnostic
- Enables easier unit testing and code reusability
- Maintains separation from HTTP concerns

This architectural pattern ensures each layer has a single, well-defined responsibility, making the codebase easier to understand, test, and extend.

---

## 2. Database Implementation

### Technology Choice: `better-sqlite3`
Selected for its:
- Zero-configuration setup (file-based storage)
- Synchronous API for simpler code flow
- High performance for read-heavy operations
- No external database server required

### Schema Design

```sql
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT NOT NULL CHECK(priority IN ('Low', 'Medium', 'High')),
  due_date TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Open' CHECK(status IN ('Open', 'In Progress', 'Done')),
  created_at TEXT DEFAULT (datetime('now', 'localtime'))
)
```

### Key Design Features:

**Data Validation at Database Level:**
- `NOT NULL` constraints prevent missing critical data
- `CHECK` constraints enforce valid values for `priority` and `status` fields
- This prevents invalid data insertion at the database layer itself

**Smart Defaults:**
- `status` defaults to `'Open'` for newly created tasks
- `created_at` automatically captures timestamp
- Reduces client-side code complexity

**Auto-increment Primary Key:**
- Automatically generates unique identifiers
- Simplifies task creation logic

---

## 3. Frontend Architecture

### Technology Stack
Built with React for a component-based, declarative UI approach.

### Component Organization
The application is structured into focused, reusable components:
- **TaskForm** - Handles task creation inputs
- **TaskList** - Displays and manages task items
- **InsightsPanel** - Shows analytics and summaries

Each component follows the single responsibility principle, making the code modular and maintainable.

### State Management Strategy
- Uses React Hooks (`useState`, `useEffect`) for local state management
- Appropriate for the application's scope without additional complexity
- Parent component (`App.jsx`) manages data fetching
- Props-based data flow to child components
- Callback functions passed down for child-to-parent communication

### Data Synchronization
- Central data fetching in the main component
- Child components trigger re-fetches through callbacks
- Ensures UI stays synchronized with backend state

---

## 4. Insights Generation System

### Implementation Approach
The insights feature uses a rule-based logic system in `insight.service.js`.

### Process Flow:

**Step 1: Data Collection**
- Executes targeted SQL aggregation queries
- Gathers metrics: open task count, upcoming deadlines, priority distribution

**Step 2: Analysis & Summary Generation**
- Applies conditional logic to analyze collected metrics
- Constructs contextual, human-readable summary text
- Adapts message based on specific conditions:
  - No pending tasks → positive reinforcement message
  - Tasks due soon → urgency alert
  - Priority concentration → focus area identification
  - Balanced workload → diversity acknowledgment

### Benefits:
- Delivers actionable insights without external dependencies
- Fast execution with minimal computational overhead
- Deterministic and predictable output
- Easy to extend with additional rules

---

## Design Philosophy

The application emphasizes:
- **Simplicity** - Clear, readable code over clever abstractions
- **Separation of Concerns** - Each module has a distinct purpose
- **Data Integrity** - Validation at multiple layers
- **Maintainability** - Structure supports future enhancements

These principles create a robust foundation for a production-ready task management system.