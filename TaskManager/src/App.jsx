import React, { useState, useEffect } from 'react';
import './TaskManager.css';


const TaskManager = () => {
  const [tasks, setTasks] = useState(() => {
    const storedTasks = localStorage.getItem('tasks');
    return storedTasks ? JSON.parse(storedTasks) : [];
  });

  const [taskInput, setTaskInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [deleteTaskId, setDeleteTaskId] = useState(null);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  },[tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return alert('Task name cannot be empty');
    
    setIsLoading(true);
    setTimeout(() => {
      setTasks(prev => [...prev,
        { id: Date.now(), text: taskInput.trim(), completed: false }
      ]);
      setTaskInput('');
      setIsLoading(false);
    },500);
  };

  const toggleComplete = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const confirmDelete = (id) => {
    setDeleteTaskId(id);
  };

  const handleDelete = () => {
    setIsLoading(true);
    setTimeout(() => {
      setTasks(prev => prev.filter(task => task.id !== deleteTaskId));
      setDeleteTaskId(null);
      setIsLoading(false);
    },500);
  };

  return (
    <div className="mainContainer">
      <h2>Task Manager</h2>

      <form onSubmit={handleAddTask} className="insertNewTask">
        <input type="text" placeholder="Enter new task" value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        />
        <button type="submit" disabled={isLoading}>Add Task</button>
      </form>

      {isLoading && <p className="loading">Processing...</p>}

      {tasks.length === 0 ? (
        <p className="noTasks">No tasks available. Add a new task.</p>
      ):(
        <ul className="taskDisplay">
          {tasks.map(task => (
            <li key={task.id} className={task.completed ? 'completed':''}>
              <span onClick={() => toggleComplete(task.id)}>
                {task.text}
              </span>
              <div className="actions">
                <button onClick={() => toggleComplete(task.id)}>
                  {task.completed ? 'Complete':'Pending'}
                </button>
                <button onClick={() => confirmDelete(task.id)} className="delete">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {deleteTaskId && (
        <div className="deletePrompt">
          <div className="dP-content">
            <p>Are you sure you want to delete this task?</p>
            <button onClick={handleDelete} disabled={isLoading}>Delete</button>
            <button onClick={() => setDeleteTaskId(null)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskManager;