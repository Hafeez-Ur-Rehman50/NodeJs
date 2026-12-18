import express from "express"
import { deletedata, postdata, showdata, updatedata } from "../Controllers/StudentController.js"

const Studentroute = express.Router()

Studentroute.post('/postdata',postdata)
Studentroute.get('/showdata',showdata)
Studentroute.put('/updatedata',updatedata)
Studentroute.delete('/deletedata',deletedata)


export default Studentroute;