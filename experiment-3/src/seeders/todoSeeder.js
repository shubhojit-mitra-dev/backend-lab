const mongoose = require('mongoose');
const Todo = require('../models/Todo');
const connectDB = require('../config/database');

const sampleTodos = [
    {
        title: 'Complete Backend Lab',
        description: 'Complete all the experiments for the backend lab assignment',
        completed: false,
        priority: 'high',
        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000) 
    },
    {
        title: 'Complete Backend Project',
        description: 'Complete all the tasks for the backend project',
        completed: false,
        priority: 'medium',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) 
    },
    {
        title: 'Exercise',
        description: 'Ye sab nhi hoga to health kharab ho jayegi',
        completed: true,
        priority: 'medium'
    }
];

const seedDatabase = async () => {
    try {
        await connectDB();
        
        // Clear existing todos
        await Todo.deleteMany({});
        console.log('Cleared existing todos');
        
        // Insert sample todos
        const todos = await Todo.insertMany(sampleTodos);
        console.log(`Seeded ${todos.length} todos successfully`);
        
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

// Run seeder if called directly
if (require.main === module) {
    seedDatabase();
}

module.exports = seedDatabase;