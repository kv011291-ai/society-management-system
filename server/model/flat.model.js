import mongoose,{Mongoose} from "mongoose";



const flatschema = new mongoose.Schema({

flatNumber:{
    type : Number,
},

block:{
    type: String,
},

floor:{
    type : Number
}


})

const flat = mongoose.model(flat, flatschema)

export default flat;