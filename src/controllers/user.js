const express = require('express');

const router = express.Router();

// Mock database
let users = [];
let todos = [];

// Create a new user
router.post('/users', (req, res) => {
    const { name, email } = req.body;
    const id = users.length + 1;
    const user = { id, name, email };
    users.push(user);
    res.status(201).json(user);
});

// Get all users
router.get('/users', (req, res) => {
    res.json(users);
});

// Get user by ID
router.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
});

// Create a to-do for a user
router.post('/users/:id/todos', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const { title, completed = false } = req.body;
    const todoId = todos.length + 1;
    const todo = { id: todoId, userId, title, completed };
    todos.push(todo);
    res.status(201).json(todo);
});

// Get all to-dos for a user
router.get('/users/:id/todos', (req, res) => {
    const userId = parseInt(req.params.id);
    const userTodos = todos.filter(t => t.userId === userId);
    res.json(userTodos);
});

module.exports = router;