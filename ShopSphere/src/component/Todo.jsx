import React, { useState } from 'react'
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import axios from 'axios';
import {Card,CardAction,CardContent,CardHeader,CardTitle} from '../components/ui/card'
const Todo = () => {
    const [todos,setTodos] = useState([{
        id : 1,
        task : "Reading",
        completed : false
     },
    {
        id : 2,
        task : "Singing",
        completed : true
     }]);
    const [task,setTask] = useState("");
    const [editing,setEditing] = useState(true);

    const handleChange = (e) =>{
          setTask(e.target.value);
    }
    const handleEdit = (todo) =>{
        setTask(todo.task);
        setEditing(todo.id);
    }
     const handleDelete = (id) =>{
        setTodos(todos.filter((todo)=>todo.id!==id));
    }
    const handleAddorEdit = (e) =>{
        e.preventDefault();
        if(editing){
            setTodos(todos.map((todo)=>(
                todo.id === editing ? {...todo,task:task} : todo
            )))
        }
        else{
            setTodos([...todos,{
                id : Date.now(),
                task : task,
                completed : false
            }])
        }
        setEditing(false);
        setTask("");
    }

    const handleCompleted = (id)=>{
        setTodos(todos.map((todo)=>(
            todo.id === id? {...todo,completed : !todo.completed} : todo
        )))
    }
  return (
    <div>
        <form>
            <Label>Task</Label>
            <Input type = "text" placeholder = "Enter the task."
            name = "task"
            value = {task}
            onChange = {(e)=>handleChange(e)}/>
            <Button variant='destructive' onClick={(e)=>handleAddorEdit(e)}>{editing ? "Update" : "Add"}</Button>
            
        </form>
        {todos.map((todo)=>(
            <Card>
                <CardHeader>
                    <CardTitle>
                        <span>
                            {todo.task}
                        </span>
                        <CardAction>
                            <Button onClick={()=>handleCompleted(todo.id)}>{todo.completed?"Completed" : "In-progress"}</Button></CardAction>
                    </CardTitle>
                </CardHeader>
                <CardContent>
              <Button variant='outline' onClick = {()=>handleEdit(todo)}> ✒️ Edit </Button>      
             <Button variant='destructive' onClick = {()=>handleDelete(todo.id)}>🗑️ Delete</Button>
                </CardContent>
            </Card>
        ))}
    </div>
  )
}

export default Todo