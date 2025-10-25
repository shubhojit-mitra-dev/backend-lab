const Todo = require('../models/Todo');

class TodoService {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }

  create(title, description) {
    if (!title || title.trim() === '') {
      throw new Error('Title is required');
    }
    const todo = new Todo(this.nextId++, title, description);
    this.todos.push(todo);
    return todo;
  }

  getAll() {
    return this.todos;
  }

  getById(id) {
    return this.todos.find(todo => todo.id === id);
  }

  update(id, title, description) {
    const todo = this.getById(id);
    if (!todo) {
      throw new Error('Todo not found');
    }
    todo.update(title, description);
    return todo;
  }

  delete(id) {
    const index = this.todos.findIndex(todo => todo.id === id);
    if (index === -1) {
      throw new Error('Todo not found');
    }
    return this.todos.splice(index, 1)[0];
  }

  toggleComplete(id) {
    const todo = this.getById(id);
    if (!todo) {
      throw new Error('Todo not found');
    }
    todo.toggle();
    return todo;
  }
}

module.exports = TodoService;
