const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  completed: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium'
  },
  dueDate: {
    type: Date
  },
  tags: [{
    type: String,
    trim: true
  }],
  completedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// INDEXING - Create indexes for better query performance
todoSchema.index({ title: 'text', description: 'text' }); // Text search index
todoSchema.index({ completed: 1, priority: -1 }); // Compound index
todoSchema.index({ dueDate: 1 }); // Single field index
todoSchema.index({ tags: 1 }); // Array field index

// VIRTUAL PROPERTIES - Computed properties that don't get stored in DB
todoSchema.virtual('isOverdue').get(function() {
  if (!this.dueDate || this.completed) return false;
  return new Date() > this.dueDate;
});

todoSchema.virtual('status').get(function() {
  if (this.completed) return 'completed';
  if (this.isOverdue) return 'overdue';
  return 'pending';
});

todoSchema.virtual('daysUntilDue').get(function() {
  if (!this.dueDate) return null;
  const diff = this.dueDate - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
});

// Enable virtuals in JSON output
todoSchema.set('toJSON', { virtuals: true });
todoSchema.set('toObject', { virtuals: true });

// MIDDLEWARE (TRIGGERS) - Pre-save hook
todoSchema.pre('save', function(next) {
  console.log(`[PRE-SAVE] Processing todo: ${this.title}`);
  
  // Auto-set completedAt when marking as completed
  if (this.isModified('completed')) {
    if (this.completed && !this.completedAt) {
      this.completedAt = new Date();
      console.log('[PRE-SAVE] Set completedAt timestamp');
    } else if (!this.completed) {
      this.completedAt = null;
      console.log('[PRE-SAVE] Cleared completedAt timestamp');
    }
  }
  
  next();
});

// MIDDLEWARE - Post-save hook
todoSchema.post('save', function(doc) {
  console.log(`[POST-SAVE] Todo saved: ${doc.title} (ID: ${doc._id})`);
});

// MIDDLEWARE - Pre-remove hook
todoSchema.pre('remove', function(next) {
  console.log(`[PRE-REMOVE] Deleting todo: ${this.title}`);
  next();
});

// MIDDLEWARE - Post-remove hook
todoSchema.post('remove', function(doc) {
  console.log(`[POST-REMOVE] Todo deleted: ${doc.title}`);
});

// MIDDLEWARE - Pre-update hooks
todoSchema.pre('findOneAndUpdate', function(next) {
  console.log('[PRE-UPDATE] Updating todo...');
  const update = this.getUpdate();
  
  // Auto-set completedAt when marking as completed via update
  if (update.$set && update.$set.completed === true) {
    update.$set.completedAt = new Date();
  } else if (update.$set && update.$set.completed === false) {
    update.$set.completedAt = null;
  }
  
  next();
});

// STATIC METHODS - Model-level methods
todoSchema.statics.findByPriority = function(priority) {
  return this.find({ priority });
};

todoSchema.statics.findOverdue = function() {
  return this.find({
    completed: false,
    dueDate: { $lt: new Date() }
  });
};

// INSTANCE METHODS - Document-level methods
todoSchema.methods.toggleComplete = function() {
  this.completed = !this.completed;
  return this.save();
};

todoSchema.methods.addTag = function(tag) {
  if (!this.tags.includes(tag)) {
    this.tags.push(tag);
    return this.save();
  }
  return this;
};

const Todo = mongoose.model('Todo', todoSchema);

module.exports = Todo;
