import { useState, useEffect } from 'react';
import { tasksAPI } from '../services/api';
import AddTask from '../components/AddTask';
import EditTask from '../components/EditTask';
import ReportChart from '../components/ReportChart';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, completed, incomplete
  const [showAddTask, setShowAddTask] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [showReports, setShowReports] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, [user.id]);

  const fetchTasks = async () => {
    try {
      const tasksData = await tasksAPI.getTasks(user.id);
      setTasks(tasksData);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreated = (newTask) => {
    setTasks([newTask.task, ...tasks]);
    setShowAddTask(false);
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks(tasks.map(task => 
      task.id === updatedTask.task.id ? updatedTask.task : task
    ));
    setEditingTask(null);
  };

  const handleTaskDeleted = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksAPI.deleteTask(taskId, user.id);
        setTasks(tasks.filter(task => task.id !== taskId));
      } catch (error) {
        console.error('Error deleting task:', error);
        alert('Failed to delete task');
      }
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const response = await tasksAPI.updateTask(
        task.id,
        user.id,
        task.title,
        task.description,
        !task.completed
      );
      setTasks(tasks.map(t => 
        t.id === task.id ? response.task : t
      ));
    } catch (error) {
      console.error('Error updating task:', error);
      alert('Failed to update task');
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'incomplete') return !task.completed;
    return true;
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const incompleteCount = tasks.length - completedCount;

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your tasks...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <div className="user-info">
            <h1>Welcome back!</h1>
            <p>{user.email}</p>
          </div>
          <button onClick={onLogout} className="logout-button">
            Logout
          </button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-stats">
          <div className="stat-card">
            <h3>Total Tasks</h3>
            <span className="stat-number">{tasks.length}</span>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <span className="stat-number completed">{completedCount}</span>
          </div>
          <div className="stat-card">
            <h3>Remaining</h3>
            <span className="stat-number remaining">{incompleteCount}</span>
          </div>
        </div>

        <div className="dashboard-actions">
          <button 
            onClick={() => setShowAddTask(true)} 
            className="add-task-button"
          >
            + Add New Task
          </button>
          <button 
            onClick={() => setShowReports(!showReports)} 
            className="reports-button"
          >
            {showReports ? 'Hide Reports' : 'Show Reports'}
          </button>
        </div>

        {showReports && (
          <div className="reports-section">
            <ReportChart userId={user.id} />
          </div>
        )}

        <div className="task-filters">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All Tasks
          </button>
          <button 
            className={filter === 'incomplete' ? 'active' : ''} 
            onClick={() => setFilter('incomplete')}
          >
            Incomplete
          </button>
          <button 
            className={filter === 'completed' ? 'active' : ''} 
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        <div className="tasks-list">
          {filteredTasks.length === 0 ? (
            <div className="no-tasks">
              <p>No tasks found. {filter !== 'all' && `Try changing the filter or `}Create your first task!</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-content">
                  <div className="task-checkbox">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => handleToggleComplete(task)}
                    />
                  </div>
                  <div className="task-details">
                    <h3 className="task-title">{task.title}</h3>
                    {task.description && (
                      <p className="task-description">{task.description}</p>
                    )}
                    <div className="task-dates">
                      <span>Created: {new Date(task.createdAt).toLocaleDateString()}</span>
                      {task.completedAt && (
                        <span>Completed: {new Date(task.completedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="task-actions">
                  <button 
                    onClick={() => setEditingTask(task)}
                    className="edit-button"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleTaskDeleted(task.id)}
                    className="delete-button"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {showAddTask && (
        <AddTask
          userId={user.id}
          onTaskCreated={handleTaskCreated}
          onClose={() => setShowAddTask(false)}
        />
      )}

      {editingTask && (
        <EditTask
          task={editingTask}
          userId={user.id}
          onTaskUpdated={handleTaskUpdated}
          onClose={() => setEditingTask(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;