const Todo = require('../models/Todo')

exports.getTodo=async(req,res,next)=>{
    try{
       const data = await Todo.find({user : req.user.id});
       res.status(200).json(data); 
    }
    catch(err){
        next(err);
    }
}
exports.getTodoById = async(req,res,next) =>{
    try{
     // const id = await req.params.id;
      const data = await Todo.findById({
        _id:req.params.id,
        user : req.user.id
    });
    if(!data){
        return res.status(404).json({
            message : "Task not found"
        })
    }
      res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
}
exports.createTodo=async(req,res,next)=>{
    try{
      const {task,completed} = req.body;
      const data = await Todo.create({
        task,
        user : req.user.id
      })
      res.status(201).json(data);
    }
    catch(err){
        next(err);
    }
}
exports.editTodo = async(req,res,next)=>{
    try{
        const data = await Todo.findByIdAndUpdate({
            _id : req.params.id,
            user : req.user.id

        },req.body,
        {new : true ,runValidators:true});
       if(!data){
        return res.status(404).json({
            message : "Task not found"
        })
       }
        res.status(200).json(data);
    }
    catch(err){
        next(err);
    }
    
}
exports.deleteTodo = async(req,res,next)=>{
   try{
     const data = await Todo.findByIdAndDelete({
            _id : req.params.id,
            user : req.user.id

        });
        if(!data){
        return res.status(404).json({
            message : "Task not found"
        })
    }
    res.status(200).json({
        message : "Task Deleted Successfully."
    });
   }
   catch(err){
    next(err);
   }
}
