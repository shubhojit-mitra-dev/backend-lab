const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

// Get all todos for authenticated user
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userTodos = await Todo.find({ userId: req.user.id });
    res.json({ todos: userTodos });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Create new todo
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const newTodo = await Todo.create({
      title,
      description: description || '',
      userId: req.user.id
    });

    res.status(201).json({ 
      message: 'Todo created successfully', 
      todo: newTodo 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update todo
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const { title, description, completed } = req.body;

    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Check if user owns this todo
    if (todo.userId.toString() !== req.user.id) {
      return res.status(403).json({ 
        message: 'Access denied. You can only update your own todos.' 
      });
    }

    if (title !== undefined) todo.title = title;
    if (description !== undefined) todo.description = description;
    if (completed !== undefined) todo.completed = completed;

    await todo.save();

    res.json({ 
      message: 'Todo updated successfully', 
      todo 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete todo
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    // Check if user owns this todo
    if (todo.userId.toString() !== req.user.id) {
      return res.status(403).json({ 
        message: 'Access denied. You can only delete your own todos.' 
      });
    }

    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Admin only: Get all todos from all users
router.get('/admin/all', authenticateToken, authorizeRole('admin'), async (req, res) => {
  try {
    const allTodos = await Todo.find().populate('userId', 'name email');
    res.json({ 
      message: 'All todos (admin access)', 
      count: allTodos.length,
      todos: allTodos 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
