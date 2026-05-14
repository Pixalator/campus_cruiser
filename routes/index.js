var express = require('express');
var router = express.Router();
//  const {}=require("../controllers")

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

router.get('/drive_ride',function(req,res){
  res.render("drive_ride")
})

module.exports=router