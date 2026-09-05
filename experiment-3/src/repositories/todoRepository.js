const Todo = require('../models/Todo');

class TodoRepository {
    // Get all todos with optional filtering
    async findAll(filter = {}) {
        try {
            return await Todo.find(filter).sort({ createdAt: -1 });
        } catch (error) {
            throw new Error(`Error fetching todos: ${error.message}`);
        }
    }

    // Get todo by ID
    async findById(id) {
        try {
            const todo = await Todo.findById(id);
            if (!todo) {
                throw new Error('Todo not found');
            }
            return todo;
        } catch (error) {
            throw new Error(`Error fetching todo: ${error.message}`);
        }
    }

    // Create new todo
    async create(todoData) {
        try {
            const todo = new Todo(todoData);
            return await todo.save();
        } catch (error) {
            throw new Error(`Error creating todo: ${error.message}`);
        }
    }

    // Update todo by ID
    async update(id, updateData) {
        try {
            const todo = await Todo.findByIdAndUpdate(
                id,
                updateData,
                { new: true, runValidators: true }
            );
            if (!todo) {
                throw new Error('Todo not found');
            }
            return todo;
        } catch (error) {
            throw new Error(`Error updating todo: ${error.message}`);
        }
    }

    // Delete todo by ID
    async delete(id) {
        try {
            const todo = await Todo.findByIdAndDelete(id);
            if (!todo) {
                throw new Error('Todo not found');
            }
            return todo;
        } catch (error) {
            throw new Error(`Error deleting todo: ${error.message}`);
        }
    }

    // Get todos by completion status
    async findByStatus(completed) {
        try {
            return await Todo.find({ completed }).sort({ createdAt: -1 });
        } catch (error) {
            throw new Error(`Error fetching todos by status: ${error.message}`);
        }
    }

    // Get todos by priority
    async findByPriority(priority) {
        try {
            return await Todo.find({ priority }).sort({ createdAt: -1 });
        } catch (error) {
            throw new Error(`Error fetching todos by priority: ${error.message}`);
        }
    }
}

module.exports = new TodoRepository();