
const express =require("express");
const { registerUser, loginUser, logoutUser,resgisterfoodPatner,
    loginfoodPatner,logoutfoodPatner

} = require("../controllers/auth.controller");

const router=express.Router();

//user auth api
router.post('/user/register',registerUser);
router.post('/user/login',loginUser);
router.get('/user/logout',logoutUser)


//food patner api
router.post('/foodPatner/register',resgisterfoodPatner);
router.post('/foodPatner/login',loginfoodPatner);
router.get('/foodPatner/logout',logoutfoodPatner)




module.exports=router;