import { useState } from 'react';

function TaskList({ tasks, loading, error, onTaskUpdate, onFilterChange }) {
  const [filters, setFilters] = useState({
    status: '',
    priority: ''
  });

  const handleFilterUpdate = (filterName, value) => {
    const updatedFilters = {
      ...filters,
      [filterName]: value
    };
    setFilters(updatedFilters);
    onFilterChange(updatedFilters);
  };

  const handleStatusChange = (taskId, newStatus) => {
    onTaskUpdate(taskId, { status: newStatus });
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Done':
        return 'bg-green-50 border-green-200';
      case 'In Progress':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const isTaskOverdue = (dueDate, status) => {
    if (status === 'Done') return false;
    return new Date(dueDate) < new Date();
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    return new Date(a.due_date) - new Date(b.due_date);
  });

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Tasks</h2>
        
        <div className="flex gap-3">
          <select
            value={filters.status}
            onChange={(e) => handleFilterUpdate('status', e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
          >
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Done">Done</option>
          </select>

          <select
            value={filters.priority}
            onChange={(e) => handleFilterUpdate('priority', e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-700"
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>

      {loading && (
        <div className="text-center py-8 text-gray-500">
          Loading tasks...
        </div>
      )}

      {error && (
        <div className="text-center py-4 text-red-600 bg-red-50 rounded-md">
          Error: {error}
        </div>
      )}

      {!loading && !error && sortedTasks.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No tasks found. Create your first task above!
        </div>
      )}

      {!loading && !error && sortedTasks.length > 0 && (
        <div className="space-y-3">
          {sortedTasks.map((task) => {
            const overdue = isTaskOverdue(task.due_date, task.status);
            
            return (
              <div
                key={task.id}
                className={`border-2 rounded-lg p-4 transition-all hover:shadow-md ${getStatusColor(task.status)}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="text-gray-600 text-sm mt-1">
                        {task.description}
                      </p>
                    )}
                  </div>
                  
                  <span className={`ml-3 px-3 py-1 text-xs font-medium rounded-full border ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-200">
                  <div>
                    <span className={`text-sm ${overdue ? 'text-red-600 font-semibold' : 'text-gray-600'}`}>
                      Due: {new Date(task.due_date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                    {overdue && (
                      <span className="ml-2 text-red-600 text-xs font-semibold">
                        (OVERDUE)
                      </span>
                    )}
                  </div>

                  <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task.id, e.target.value)}
                    className="px-3 py-1.5 text-sm border-2 border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white text-gray-900 font-medium"
                  >
                    <option value="Open">Open</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Done">Done</option>
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TaskList;