const express = require('express');
const bodyParser = require('body-parser');
const connectDB = require('./config/database');
const todosRoutes = require('./routes/todos');

const app = express();
const port = 3000;

connectDB();


app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

app.use(bodyParser.json());
app.use(express.json());

app.use('/todos', todosRoutes);

app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Todo API is running' });
});

app.listen(port, () => {
    console.log(`To-do app listening at http://localhost:${port}`);
});