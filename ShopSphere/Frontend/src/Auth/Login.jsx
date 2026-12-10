import React, { useState } from 'react'
import { z } from 'zod';
import { data, useNavigate } from 'react-router-dom';
import axios from 'axios';
const Login = () => {
    const [user,setUser] = useState({})
    
    // const [ email,setEmail] = useState("");
    // const [password,setPassword] = useState("");
    const [message,setMessage] = useState("");
    const navigate = useNavigate();
    const API = ' https://shopsphere-final-1.onrender.com'
    const userSchema = z.object({
        
        email : z.string().email("Invalid email . "),
        password : z.string().min(8,"Enter alteast 8 characters")
    })
    const handleChange = (e) =>{
        const {name,value} = e.target;
        setUser({...user,[name]:value})
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();
        const response = userSchema.safeParse(user);
      
        if(response.success){
            
            try{
                const userData = await axios.post(`${API}/user/login`,user,{
                    withCredentials : true
                });
                if(!userData){
                alert("Invalid login")
           
                }
            alert("Login successful 💯✅.");
            navigate('/dashboard');
            }catch(err){
                alert(err);
            }
        }
        else{
            alert(response.error.issues[0].message);
            console.log(data);
        }
        
    }
  return (
    <div>
        <form onSubmit={(e)=>handleSubmit(e)}>
            <label>Email : </label>
            <input type = "email" placeholder = "Enter the email"
             name = 'email'
             value = {user.email}
             onChange={(e)=>handleChange(e)}
            />
            <br/><br/>

            <label>Password : </label>
            <input type = "password" placeholder = "Enter the password" 
            name = 'password'
            value = {user.password}
            onChange={(e)=>handleChange(e)}
            />

            <br/><br/>
            <button type = 'submit'>Submit</button>

        </form>
        <p>{message}</p>
    </div>
  )
}

export default Login