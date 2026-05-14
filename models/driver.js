const mongoose = require("mongoose")

const driverSchema = new mongoose.Schema(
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
        drivingLicence:{
            type:Number,
            required:true,
        },
        vehicle_RC_number:{
            type:String,
            required:true
        },
        password:{
            type:String,
            required:true,
        },
    },
    {timestamps:true}
);


const Driver= mongoose.model("driver",driverSchema)

module.exports=Driver