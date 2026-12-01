const { getTodoById, createTodo, deleteTodo, editTodo, getTodo } = require('../controllers/todoController');
const express = require('express');

const todoRouter = express.Router();
todoRouter.get('/',getTodo);
todoRouter.get('/:id',getTodoById);
todoRouter.post('/',createTodo);
todoRouter.put('/:id',editTodo);
todoRouter.delete('/',deleteTodo);
module.exports = todoRouter