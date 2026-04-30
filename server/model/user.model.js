import mongoose,{mongoose} from "mongoose";



const user = userschema = new mongoose.Schema({

 name : {
        type : String,
        required : [true,"name is required"],
        trim : true,

 },
  
 email : {
   
    type : String,
    required : [true,"Email is required" ],
    trim : true,

 }, 
  password : {
 type : String ,
 required : [true, "password is required"],
 trim : true,

  },

  role : {
  type : String,
   enum : ['admin','resident','security_guard'],
   default : 'admin',

  },
  isActive : {
     type : Boolean,
     default : true,
  },

  profilephoto :{
    type : String,
  },

  flat : {
    type : mongoose.Schema.Types.ObjectId,
    ref : 'flat' ,
  }

})

const user = mongoose.model('user', userschema);

export default user ;