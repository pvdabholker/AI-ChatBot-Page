import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose'
import cors from 'cors'
import chatbotRoutes from './routes/chatbot.route.js';

const app =express()
dotenv.config()

const port = process.env.PORT || 3000

//middleware
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//database connnection

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("connection to MongoDB")
}).catch((error)=>{
    console.log("Error connecting to mongoDB",error)
})

// Defining routes 
app.use("/bot/v1", chatbotRoutes)


app.listen(port,()=>{
    console.log(`app listening on Port ${port}`)
})

