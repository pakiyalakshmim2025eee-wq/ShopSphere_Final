import React, { useEffect ,useState} from 'react'
import {io} from 'socket.io-client'
import { Input } from '../components/ui/input'; 
import { Button } from '../components/ui/button';


const SocketEg = () => {
    const [message,setMessage] = useState('');
    const [messages,setMessages] = useState([]);
    const [connected,setConnected] = useState(false);
    const [socket,setSocket] = useState(null);

    useEffect(()=>{
        const newSocket = io(' https://shopsphere-final-1.onrender.com',{
            withCredentials:true
        });
        setSocket(newSocket);
        newSocket.on('connect',()=>{
            console.log("Server connected:",newSocket.id);
            setConnected(true);
            newSocket.on('receiveMessage',(data)=>{
                console.log("Message Received",data);
                setMessages((prev)=>[...prev,data]);
            })
        })
        newSocket.on('disconnect',()=>{
            console.log("User Disconnect :",newSocket.id);
            setConnected(false);
        })

        return ()=>{
            newSocket.disconnect();
        }
    },[])

    const handleSubmit = (e) =>{
        e.preventDefault();
        socket.emit('sendMessage',message);
        console.log("Message Send",message);
        setMessage('');
    }
  return (
    <div>
        <form>
            <h1>Socket - IO</h1>
            <p>{connected? 'connected' : 'not connected'}</p>
            <input placeholder='Enter the message'
            onChange={(e)=>setMessage(e.target.value)}
            value = {message}/>
            <Button onClick={(e)=>handleSubmit(e)}>Send 🚀</Button>
        </form>
        {messages.map((msg,index)=>(
            <p key={index}>{msg.senderId} : {msg.message}</p>
        ))}
    </div>
  )
}

export default SocketEg