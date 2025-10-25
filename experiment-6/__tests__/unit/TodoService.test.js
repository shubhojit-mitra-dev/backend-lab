const TodoService = require('../../src/services/TodoService');

describe('TodoService - Unit Tests', () => {
  let todoService;

  beforeEach(() => {
    todoService = new TodoService();
  });

  describe('create()', () => {
    test('should create a new todo', () => {
      const todo = todoService.create('Test Todo', 'Test Description');
      
      expect(todo.id).toBe(1);
      expect(todo.title).toBe('Test Todo');
      expect(todo.description).toBe('Test Description');
      expect(todo.completed).toBe(false);
    });

    test('should increment id for each new todo', () => {
      const todo1 = todoService.create('Todo 1', 'Description 1');
      const todo2 = todoService.create('Todo 2', 'Description 2');
      
      expect(todo1.id).toBe(1);
      expect(todo2.id).toBe(2);
    });

    test('should throw error when title is empty', () => {
      expect(() => todoService.create('', 'Description')).toThrow('Title is required');
    });

    test('should throw error when title is only whitespace', () => {
      expect(() => todoService.create('   ', 'Description')).toThrow('Title is required');
    });
  });

  describe('getAll()', () => {
    test('should return empty array initially', () => {
      expect(todoService.getAll()).toEqual([]);
    });

    test('should return all todos', () => {
      todoService.create('Todo 1', 'Description 1');
      todoService.create('Todo 2', 'Description 2');
      
      const todos = todoService.getAll();
      expect(todos).toHaveLength(2);
    });
  });

  describe('getById()', () => {
    test('should return todo by id', () => {
      const created = todoService.create('Test Todo', 'Test Description');
      const found = todoService.getById(created.id);
      
      expect(found).toBe(created);
    });

    test('should return undefined for non-existent id', () => {
      expect(todoService.getById(999)).toBeUndefined();
    });
  });

  describe('update()', () => {
    test('should update todo title and description', () => {
      const todo = todoService.create('Old Title', 'Old Description');
      const updated = todoService.update(todo.id, 'New Title', 'New Description');
      
      expect(updated.title).toBe('New Title');
      expect(updated.description).toBe('New Description');
    });

    test('should throw error when todo not found', () => {
      expect(() => todoService.update(999, 'Title', 'Description')).toThrow('Todo not found');
    });
  });

  describe('delete()', () => {
    test('should delete todo by id', () => {
      const todo = todoService.create('Test Todo', 'Test Description');
      const deleted = todoService.delete(todo.id);
      
      expect(deleted).toBe(todo);
      expect(todoService.getAll()).toHaveLength(0);
    });

    test('should throw error when todo not found', () => {
      expect(() => todoService.delete(999)).toThrow('Todo not found');
    });
  });

  describe('toggleComplete()', () => {
    test('should toggle todo completion status', () => {
      const todo = todoService.create('Test Todo', 'Test Description');
      
      expect(todo.completed).toBe(false);
      todoService.toggleComplete(todo.id);
      expect(todo.completed).toBe(true);
    });

    test('should throw error when todo not found', () => {
      expect(() => todoService.toggleComplete(999)).toThrow('Todo not found');
    });
  });
});
