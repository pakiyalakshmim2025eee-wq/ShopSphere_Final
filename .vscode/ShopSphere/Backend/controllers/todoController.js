const Todo = require('../models/Todo')

exports.getTodo=async(req,res)=>{
    try{
       const data = await Todo.find();
       res.status(200).json(data); 
    }
    catch(err){
        res.status(401).send(err);
    }
}
exports.getTodoById = async(req,res) =>{
    try{
     // const id = await req.params.id;
      const data = await Todo.findById(req.params.id);
      res.status(200).json(data);
    }
    catch(err){
        res.status(401).send(err);
    }
}
exports.createTodo=async(req,res)=>{
    try{
      const newTask = new Todo(req.body);
      const data = await newTask.save();
      res.status(201).json(data);
    }
    catch(err){
        res.status(401).send(err);
    }
}
exports.editTodo = async(req,res)=>{
    const data = await Todo.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(200).json(data);
}
exports.deleteTodo = async(req,res)=>{
    await Todo.findByIdAndDelete(req.params.id);
    res.status(200).json({
        message : "Task Deleted Successfully."
    });
}
