import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import userRouter from './routes/userRouter.js'
import authenticateUser from './middlewares/authenticate.js'
import productRouter from './routes/productRouter.js'
import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config()
console.log("Checking URI:", process.env.MONGO_URI);
const mongoUri = process.env.MONGO_URI

mongoose.connect(mongoUri).then(
    ()=>{
        console.log("Connected to MongoDB")
    }
).catch(
    (err)=>{
        console.log("Error connecting to MongoDB")
    }
)


const app = express()

app.use(cors())

app.use( express.json() )

app.use(authenticateUser)

app.use("/users", userRouter)
app.use("/products", productRouter)
 
app.listen( 3000 ,
    ()=>{
      console.log("Server is running!")  
    }
)