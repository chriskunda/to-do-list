import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  function addTask() {
    if (!input.trim()) return; // if you did not enter anything or just put in spaces then return nothing
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]); //Date.now() gives a unique number as the id
    setInput(''); //clears the input box after adding
  }

  function toggleTask(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  return (
    <div className="container">
      <h1>My To-do List</h1>

      <div className="input-row">
        <input
          value={input}
          onChange={e => setInput(e.target.value)} // updates input state every time you type a character
          onKeyDown={e => e.key === 'Enter' && addTask()} // listens for keypresses. If you hit Enter, it calls addTask()
          placeholder="Add a task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task.id} className="task-item">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span className={task.done ? 'done' : ''}>
              {task.text}
            </span>
            <button onClick={() => deleteTask(task.id)}>🗑</button>
          </li>
        ))}
      </ul>

      <p className="summary">
        {tasks.filter(t => !t.done).length} task(s) remaining
      </p>
    </div>
  );
}

export default App;