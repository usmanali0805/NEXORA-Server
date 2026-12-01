import express  from "express";
import dotenv from 'dotenv'
dotenv.config()

const app = express()

app.get('/health', (req , res)=>{
    res.status(200).json({
        statua: true,
        messge: "Server is working fine"
    })
})

app.listen(process.env.PORT , ()=>{
    console.log('server is working fine');
    
})