import { useState, useEffect } from 'react';

// Replace this with your live Render URL after Phase 5!
const API_URL = 'https://fullstack-sample-backend.onrender.com/api/tasks';


function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  // Load tasks from backend when webpage opens
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error('Error fetching tasks:', err));
  }, []);

  // Send new task to backend when form is submitted
  const addTask = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: input }),
    });
    const createdTask = await response.json();
    
    setTasks([...tasks, createdTask]);
    setInput('');
  };

  return (
    <div style={{ maxWidth: '500px', margin: '50px auto', fontFamily: 'sans-serif' }}>
      <h1>Hackathon Task Board</h1>
      
      <form onSubmit={addTask} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task..."
          style={{ flex: 1, padding: '10px', fontSize: '16px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}>
          Add
        </button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {tasks.map((task) => (
          <li key={task.id} style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>
            {task.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
