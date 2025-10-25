const Todo = require('../../src/models/Todo');

describe('Todo Model - Unit Tests', () => {
  test('should create a todo with required fields', () => {
    const todo = new Todo(1, 'Test Todo', 'Test Description');
    
    expect(todo.id).toBe(1);
    expect(todo.title).toBe('Test Todo');
    expect(todo.description).toBe('Test Description');
    expect(todo.completed).toBe(false);
    expect(todo.createdAt).toBeInstanceOf(Date);
  });

  test('should create a completed todo', () => {
    const todo = new Todo(1, 'Test Todo', 'Test Description', true);
    expect(todo.completed).toBe(true);
  });

  test('should toggle completion status', () => {
    const todo = new Todo(1, 'Test Todo', 'Test Description');
    
    expect(todo.completed).toBe(false);
    todo.toggle();
    expect(todo.completed).toBe(true);
    todo.toggle();
    expect(todo.completed).toBe(false);
  });

  test('should update title and description', () => {
    const todo = new Todo(1, 'Old Title', 'Old Description');
    
    todo.update('New Title', 'New Description');
    
    expect(todo.title).toBe('New Title');
    expect(todo.description).toBe('New Description');
  });

  test('should update only title when description is not provided', () => {
    const todo = new Todo(1, 'Old Title', 'Old Description');
    
    todo.update('New Title');
    
    expect(todo.title).toBe('New Title');
    expect(todo.description).toBe('Old Description');
  });
});
