const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const egRouter = require('./routes/egRouter');
const todoRouter = require('./routes/todoRouter');
const errorMiddleware = require('./middleware/errorMiddleware');
const userRouter = require('./routes/userRouter');
const fileRouter = require('./routes/fileRouter')
const aiRouter = require('./routes/aiRouter');
const cors = require('cors');
const helmet = require('helmet');
const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(cookieParser());

app.use(egRouter);
app.use('/todo',todoRouter);
app.use('/user',userRouter);
app.use('/file',fileRouter)
app.use('/chat',aiRouter);
app.use(errorMiddleware);

connectDB();

app.listen(process.env.PORT,()=>{
    console.log(`Server running on Port http://localhost:${process.env.PORT}`)
})