const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Temporary in-memory list (resets if server restarts)
let tasks = [
  { id: 1, text: 'Deploy backend to Render' },
  { id: 2, text: 'Connect React frontend' }
];

// GET: Send all tasks to the frontend
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// POST: Receive a new task from the frontend
app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: Date.now(),
    text: req.body.text
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
