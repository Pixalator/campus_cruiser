const mongoose = require("mongoose")

const riderSchema = new mongoose.Schema(
    {
        fullName:{
            type: String,
            required:true,
        },
        collegeEmail:{
            type: String,
            required:true,
            unique:true,
        },
        password:{
            type:String,
            required:true,
        }
    },
    {timestamps:true}
);


const Rider= mongoose.model("rider",riderSchema)

module.exports=Rider