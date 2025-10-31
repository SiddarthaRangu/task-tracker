import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import InsightsPanel from './components/InsightsPanel';

const API_BASE = 'http://localhost:3001/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Fetch tasks from backend
  const loadTasks = async (queryParams = {}) => {
    setLoading(true);
    setError('');
    
    try {
      const params = new URLSearchParams();
      if (queryParams.status) params.append('status', queryParams.status);
      if (queryParams.priority) params.append('priority', queryParams.priority);
      
      const response = await fetch(`${API_BASE}/tasks?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch tasks');
      }
      
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch insights from backend
  const loadInsights = async () => {
    try {
      const response = await fetch(`${API_BASE}/insights`);
      
      if (response.ok) {
        const data = await response.json();
        setInsights(data);
      }
    } catch (err) {
      console.error('Could not load insights:', err);
    }
  };

  // Initial load
  useEffect(() => {
    loadTasks();
    loadInsights();
  }, []);

  // Handle task creation
  const handleTaskCreate = async (taskData) => {
    try {
      const response = await fetch(`${API_BASE}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(taskData),
      });

      if (!response.ok) {
        throw new Error('Failed to create task');
      }

      await loadTasks();
      await loadInsights();
    } catch (err) {
      setError(err.message);
    }
  };

  // Handle task status update
  const handleTaskUpdate = async (taskId, updates) => {
    try {
      const response = await fetch(`${API_BASE}/tasks/${taskId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        throw new Error('Failed to update task');
      }

      await loadTasks();
      await loadInsights();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Task Management</h1>
          <p className="text-gray-600 mt-1">Organize and track your work efficiently</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <TaskForm onSubmit={handleTaskCreate} />
            <TaskList 
              tasks={tasks} 
              loading={loading}
              error={error}
              onTaskUpdate={handleTaskUpdate}
              onFilterChange={loadTasks}
            />
          </div>
          
          <div>
            <InsightsPanel insights={insights} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;