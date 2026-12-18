import  express from "express"
import Studentroute from "./Routes/StudentRoute.js"
import mongoose from "mongoose"
import e from "express"
const server = express()

server.use('/student',Studentroute)

mongoose.connect('mongodb+srv://hafeezrehman2676_db_user:fyr41JIOnMKTA4AF@cluster0.uqk43oh.mongodb.net/nodejs').then(()=>{
console.log("database has been connect to mongodb")

}).catch((e)=>{
    console.log(e)
})



server.listen(5000,()=>{

console.log("server is runnig")

})