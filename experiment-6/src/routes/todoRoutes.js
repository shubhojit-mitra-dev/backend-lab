const express = require('express');
const router = express.Router();

function createTodoRoutes(todoService) {
  router.get('/', (req, res) => {
    res.json(todoService.getAll());
  });

  router.get('/:id', (req, res) => {
    const todo = todoService.getById(parseInt(req.params.id));
    if (!todo) {
      return res.status(404).json({ error: 'Todo not found' });
    }
    res.json(todo);
  });

  router.post('/', (req, res) => {
    try {
      const { title, description } = req.body;
      const todo = todoService.create(title, description);
      res.status(201).json(todo);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  router.put('/:id', (req, res) => {
    try {
      const { title, description } = req.body;
      const todo = todoService.update(parseInt(req.params.id), title, description);
      res.json(todo);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  });

  router.patch('/:id/toggle', (req, res) => {
    try {
      const todo = todoService.toggleComplete(parseInt(req.params.id));
      res.json(todo);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  });

  router.delete('/:id', (req, res) => {
    try {
      const todo = todoService.delete(parseInt(req.params.id));
      res.json(todo);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  });

  return router;
}

module.exports = createTodoRoutes;
