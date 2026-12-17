import dns from 'dns'
dns.setServers(['1.1.1.1', '8.8.8.8'])
import express  from "express";
import dotenv from 'dotenv'
import AuthRouter from "./Routes/AuthRoutes.js";
import connectDB from './config/Connect.js';
dotenv.config()

connectDB()

const app = express()

app.use(express.json())

app.use('/api/v1/auth' , AuthRouter)
app.use('/api/v1/chat' , ()=>{
    res.status(200).json({
        statua: true,
        messge: "Chat route is working fine"
    })
})

app.get('/health', (req , res)=>{
    res.status(200).json({
        statua: true,
        messge: "Server is working fine"
    })
})

app.listen(process.env.PORT , ()=>{
    console.log('server is working fine');
    
})