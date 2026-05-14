const Driver=require("../models/driver")

async function handleDriverRegistration(req,res) {
    const {fullName,collegeEmail,drivingLicence,vehicle_RC_number,password}=req.body;
await Driver.create({
    fullName,
    collegeEmail,
    drivingLicence,
    vehicle_RC_number,
    password,
});
console.log("its working")
return res.render("cruiser_maps")
}


async function handleDriverLogin(req,res) {
    const {collegeEmail,password}=req.body;
    const driver=await Driver.findOne({collegeEmail,password});
    console.log(driver)
    if(!driver){
        return res.render("driver_login",{
            error:"Invaild Username or Password"
        })
    }

console.log("its working")
return res.render("cruiser_maps")
}


module.exports ={
    handleDriverRegistration,
    handleDriverLogin,
}