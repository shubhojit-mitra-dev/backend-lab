require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database');
const todoRoutes = require('./routes/todoRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Routes
app.use('/api', todoRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'MongoDB & Mongoose To-Do API',
    endpoints: {
      'POST /api/todos': 'Create a new todo',
      'GET /api/todos': 'Get all todos (with pagination)',
      'GET /api/todos/:id': 'Get todo by ID',
      'PUT /api/todos/:id': 'Update todo',
      'DELETE /api/todos/:id': 'Delete todo',
      'PATCH /api/todos/:id/toggle': 'Toggle todo completion',
      'GET /api/search/todos?q=query': 'Search todos',
      'GET /api/todos/priority/:priority': 'Get todos by priority',
      'GET /api/todos/filter/overdue': 'Get overdue todos',
      'GET /api/stats/todos': 'Get statistics'
    }
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
