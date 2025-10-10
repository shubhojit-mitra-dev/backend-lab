const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

// Basic CRUD routes
router.post('/todos', todoController.createTodo);
router.get('/todos', todoController.getAllTodos);
router.get('/todos/:id', todoController.getTodoById);
router.put('/todos/:id', todoController.updateTodo);
router.delete('/todos/:id', todoController.deleteTodo);

// Special operation routes
router.patch('/todos/:id/toggle', todoController.toggleTodo);
router.get('/search/todos', todoController.searchTodos);
router.get('/todos/priority/:priority', todoController.getTodosByPriority);
router.get('/todos/filter/overdue', todoController.getOverdueTodos);
router.get('/stats/todos', todoController.getStats);

module.exports = router;
