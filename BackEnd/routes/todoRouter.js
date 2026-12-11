
const express = require('express');

const {
    getTodo,
    getTodoById,
    createTodo,
    editTodo,
    deleteTodo
} = require('../controllers/todoController');

const todoRouter = express.Router();

// GET all todos
todoRouter.get('/', getTodo);

// GET todo by ID
todoRouter.get('/:id', getTodoById);

// CREATE todo
todoRouter.post("/", createTodo);

// UPDATE todo
todoRouter.put('/:id', editTodo);

// DELETE todo
todoRouter.delete('/:id', deleteTodo);

module.exports = todoRouter;
