import Stdmodel from "../Models/StudentModel.js";

export async function postdata(res,req){


const student = await Stdmodel.insertOne({
    stdname:"junaid",
    email : "junaid@gmail.com",
    contact : 98765432
})

res.send(student)
}


export async function showdata(res,req){


const student = await Stdmodel.find({ name : "junaid"

})

res.send(student)
} 
export async function updatedata(res,req){


const student = await Stdmodel.updateOne({email : "junaid@gmail.com"},
    {$set:{contact : 345677654}}
)

res.send(student)
} 
export async function deletedata(res,req){


const student = await Stdmodel.deleteOne({
    
    email : "junaid@gmail.com"
    
})

res.send(student)
} 


