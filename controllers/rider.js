const Rider=require("../models/rider")

async function handleRiderRegistration(req,res) {
    const {fullName,collegeEmail,password}=req.body;
await Rider.create({
    fullName,
    collegeEmail,
    password,
});
console.log("its working")
return res.render("rider_maps")
}


async function handleRiderLogin(req,res) {
    const {collegeEmail,password}=req.body;
    const rider=await Rider.findOne({collegeEmail,password});
    console.log(rider)
    if(!rider){
        return res.render("login",{
            error:"Invaild Username or Password"
        })
    }

console.log("its working")
return res.render("rider_maps")
}


module.exports ={
    handleRiderRegistration,
    handleRiderLogin,
}