const {parse}= require('cookie');
const app = require('./app');
const jwt = require('jsonwebtoken');
const http = require('http');
const {Server} = require('socket.io');
const connectDB = require('./config/db');
const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin: true,
        methods : ['GET','POST','PUT','DELETE'],
        credentials : true ,
        allowedHeaders : ["Context-type","Authorization"]
    }
})
io.use((socket,next)=>{
    try{
            const token = parse(socket.handshake.headers.cookie).token;
            console.log(token)
        if(!token){
            return next(new Error("Login First"));
            }
        
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
    
        socket.user = decoded;
        next();
        }
        catch(error){
           console.log("Auth Not Successfull");
           next(new Error("Internal Server Error"))
        }
    
})
io.on('connection',(socket)=>{
    console.log("User Connected"),
    console.log("User id : ",socket.id);
    socket.on('sendMessage',(data)=>{
        console.log("Message Received",data);
        io.emit('receiveMessage',{
            senderId : socket.user.id,
            message : data
        });
    })

    // socket.emit('message',`Hello ${socket.id}`);
    // socket.on('welcome',(data)=>{
    //     console.log(data);
    // })
    socket.on('disconnect',()=>{
        console.log("User Disconnected :",socket.user.id);
    })
})
const PORT = process.env.PORT || 3000;
const connectServer = async ()=>{
    try{
        await connectDB();
        server.listen(PORT,'0.0.0.0',()=>{
          console.log(`Server Running on Port : http://localhost:${PORT}`)
        }) 
    }
    catch(err){
        console.log(err.message);
    }
}
connectServer();