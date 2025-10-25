const express = require('express');
const TodoService = require('./services/TodoService');
const createTodoRoutes = require('./routes/todoRoutes');

function createApp() {
  const app = express();
  const todoService = new TodoService();

  app.use(express.json());
  app.use('/api/todos', createTodoRoutes(todoService));

  return app;
}

module.exports = createApp;
