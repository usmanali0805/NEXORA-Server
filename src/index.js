import express  from "express";
import dotenv from 'dotenv'
import AuthRouter from "./Routes/AuthRoutes";
dotenv.config()

const app = express()

app.use('/api/v1/auth' , AuthRouter)
app.use('/api/v1/chat')

app.get('/health', (req , res)=>{
    res.status(200).json({
        statua: true,
        messge: "Server is working fine"
    })
})

app.listen(process.env.PORT , ()=>{
    console.log('server is working fine');
    
})