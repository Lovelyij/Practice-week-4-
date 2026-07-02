const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, my first server!');
});

let todos = [
  { id: 1, task: "Learn Express", done: false },
  { id: 2, task: "Practice routes", done: false }
];

app.get('/todos', (req, res) => {
  res.json(todos);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
