var express = require('express');
var router = express.Router();
//  const {}=require("../controllers")
const { handleDriverRegistration,handleDriverLogin } = require("../controllers/driver");




router.get("/driver_register", function (req, res, next) {
  res.render("driver_register");
});

router.post("/driver_register", handleDriverRegistration);

router.get("/driver_login", function (req, res, next) {
  res.render("driver_login");
});
router.post("/driver_login",handleDriverLogin )



router.get('/cruiser_maps', async function(req, res, next) {
    res.render("cruiser_maps");
  });



  
module.exports=router