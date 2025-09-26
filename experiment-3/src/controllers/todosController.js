const todoRepository = require('../repositories/todoRepository');

// Get all todos
exports.getTodos = async (req, res) => {
    try {
        const { completed, priority } = req.query;
        let todos;

        if (completed !== undefined) {
            todos = await todoRepository.findByStatus(completed === 'true');
        } else if (priority) {
            todos = await todoRepository.findByPriority(priority);
        } else {
            todos = await todoRepository.findAll();
        }

        res.json(todos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get single todo by ID
exports.getTodoById = async (req, res) => {
    try {
        const todo = await todoRepository.findById(req.params.id);
        res.json(todo);
    } catch (error) {
        if (error.message.includes('not found')) {
            res.status(404).json({ error: error.message });
        } else {
            res.status(500).json({ error: error.message });
        }
    }
};

// Add a new todo
exports.addTodo = async (req, res) => {
    try {
        const newTodo = await todoRepository.create(req.body);
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Update a todo
exports.updateTodo = async (req, res) => {
    try {
        const updatedTodo = await todoRepository.update(req.params.id, req.body);
        res.json(updatedTodo);
    } catch (error) {
        if (error.message.includes('not found')) {
            res.status(404).json({ error: error.message });
        } else {
            res.status(400).json({ error: error.message });
        }
    }
};

// Delete a todo
exports.deleteTodo = async (req, res) => {
    try {
        const deletedTodo = await todoRepository.delete(req.params.id);
        res.json({ message: 'Todo deleted successfully', todo: deletedTodo });
    } catch (error) {
        if (error.message.includes('not found')) {
            res.status(404).json({ error: error.message });
        } else {
            res.status(500).json({ error: error.message });
        }
    }
};