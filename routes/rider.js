var express = require("express");
var router = express.Router();
const { handleRiderRegistration,handleRiderLogin } = require("../controllers/rider");




router.get("/rider_register", function (req, res, next) {
  res.render("rider_register");
});

router.post("/rider_register",handleRiderRegistration);

router.get("/rider_login", function (req, res, next) {
  res.render("rider_login");
});
router.post("/rider_login",handleRiderLogin )


module.exports = router;
