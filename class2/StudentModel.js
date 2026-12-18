import mongoose from "mongoose";


const StudentSchema = new mongoose.Schema({

stdname:{
type : String,
require : true,
length : 20

},
email:{require : true,
type : String,
unique : true
}
,
contact:{require : true,
type :Number,
unique : true
},
entrydate:{require : true,
type :Number,
default : Date.now()
}



})


const Stdmodel =  mongoose.model("Student", StudentSchema);
export default Stdmodel;