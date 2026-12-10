import React, { useEffect, useState } from 'react'
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import axios from 'axios';
import {Card,CardAction,CardContent,CardHeader,CardTitle} from '../components/ui/card';

const TodoApi = () => {
    const [todos,setTodos] = useState([]);
    const [task,setTask] = useState("");
    const [editing,setEditing] = useState(false);

    const API = ` https://shopsphere-final-1.onrender.com/todo/`;
    useEffect(()=>{
        fetchApi();
    },[])
    const fetchApi = async()=>{
        const res = await axios.get(API,{
            withCredentials : true
        });
        setTodos(res.data);
    }

    const handleChange = (e) =>{
          setTask(e.target.value);
    }
    const handleEdit = (todo) =>{
        setTask(todo.task);
        setEditing(todo._id);
    }
     const handleDelete = async(todo) =>{
        await axios.delete(`${API}${todo._id}`,{
            withCredentials : true
        })
        fetchApi();
    }
    const handleAddorEdit = async(e) =>{
        e.preventDefault();
        if(editing){
           await axios.put(`${API}${editing}`,{task:task},{withCredentials:true})
        }
        else{
            await axios.post(`${API}`,{task});
            
        }
        fetchApi();
        setEditing(false);
        setTask("");
    }

    const handleCompleted = async(todo)=>{
       await axios.put(`${API}${todo._id}`,{completed : !todo.completed},{withCredentials:true})
       fetchApi()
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
            <Card key = {todo._id}>
                <CardHeader>
                    <CardTitle>
                        <span>
                            {todo.task}
                        </span>
                        <CardAction>
                            <Button onClick={()=>handleCompleted(todo)}>{todo.completed?"Completed" : "In-progress"}</Button></CardAction>
                    </CardTitle>
                </CardHeader>
                <CardContent>
              <Button variant='outline' onClick = {()=>handleEdit(todo)}> ✒️ Edit </Button>      
             <Button variant='destructive' onClick = {()=>handleDelete(todo)}>🗑️ Delete</Button>
                </CardContent>
            </Card>
        ))}
    </div>
  )
}

export default TodoApi