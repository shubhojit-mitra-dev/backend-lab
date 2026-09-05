const express = require('express');
const router = express.Router();
const todosController = require('../controllers/todosController');

// GET /todos - list all todos (with optional query filters)
router.get('/', todosController.getTodos);

// GET /todos/:id - get single todo by ID
router.get('/:id', todosController.getTodoById);

// POST /todos - add a new todo
router.post('/', todosController.addTodo);

// PUT /todos/:id - update a todo
router.put('/:id', todosController.updateTodo);

// DELETE /todos/:id - delete a todo
router.delete('/:id', todosController.deleteTodo);

module.exports = router;