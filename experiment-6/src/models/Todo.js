class Todo {
  constructor(id, title, description, completed = false) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = completed;
    this.createdAt = new Date();
  }

  toggle() {
    this.completed = !this.completed;
  }

  update(title, description) {
    if (title) this.title = title;
    if (description) this.description = description;
  }
}

module.exports = Todo;
