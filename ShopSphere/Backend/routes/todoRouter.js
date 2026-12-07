const { getTodoById, createTodo, deleteTodo, editTodo, getTodo } = require('../controllers/todoController');
const express = require('express');

const todoRouter = express.Router();
const {protect} = require('../middleware/AuthMiddleware')
todoRouter.get('/',protect,getTodo);
todoRouter.get('/:id',protect,getTodoById);
todoRouter.post('/',protect,createTodo);
todoRouter.put('/:id',protect,editTodo);
todoRouter.delete('/:id',protect,deleteTodo);
module.exports = todoRouter