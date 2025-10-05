
// const userModel=require('../models/user.model.js');
// const foodPatnerModel=require('../models/foodpatner.model.js');
// const bcrypt =require('bcryptjs');
// const express = require('express');
// const jwt=require('jsonwebtoken');



//  async function registerUser(req,res){

//     const {fullName,email,password}=req.body;

//     const isUserAlreadyExists=await userModel.findOne({
//         email
//     })
//     if(isUserAlreadyExists){
//         return res.status(400).json({
//             message:"user alreasdy exists"
//         })
//     }

//     const hashPassword=await bcrypt.hash(password,10);


//     const user=await userModel.create({

//         fullName,
//         email,
//         password:hashPassword
//     })

//     const token =jwt.sign({id:user._id},process.env.JWT_SECRET)

//     res.cookie("token",token,{httpOnly: true,maxAge: 24 * 60 * 60 * 1000,})

//     res.status(201).json({
//         message:"user resgister successfully",
//         user:{
//            _id: user._id,
//         fullName: user.fullName,
//         email: user.email
//         }

//     })


// }


// async function loginUser(req,res) {
//     const {email,password}=req.body
//     const user=await userModel.findOne({
//         email
//     })
//     if(!user){
//         return res.status(400).json({
//             message:"Invalid email or password"
//         })
//     }

//     const isPasswordValid=await bcrypt.compare(password,user.password);
//     if(!isPasswordValid){
//          return res.status(400).json({
//             message:"Invalid email or password"
//         })

//     }
//     /*const token =jwt.sign({
//         id:user._id,
//     },process.env.JWT_SECRET)*/
    
//     res.cookie("token",token,{httpOnly: true,maxAge: 24 * 60 * 60 * 1000,})


//     res.status(200).json({
//         message:"user login successfully",
//         user:{
//            _id: user._id,
//         fullName: user.fullName,
//         email: user.email
//         }

//     })

// }

// async function logoutUser(req,res) {
    
//     res.clearCookie("token");
//     res.status(200).json({
//         message:"User successfully logout"
//     })
// };



// async function resgisterfoodPatner(req,res){
//  const {fullName,email,password}=req.body;
//     const isAccountAlreadyExists=await foodPatnerModel.findOne({
//         email
//     })
//     if(isAccountAlreadyExists){
//         return res.status(400).json({
//             message:"Email already exist"
//         })
//     }
//     const hashPassword=await bcrypt.hash(password,10)

//     const foodPatner=await foodPatnerModel.create({
//         fullName,
//         email,
//         password:hashPassword

//     })
//     const token =jwt.sign({
//         id:foodPatner._id,
//     },process.env.JWT_SECRET)

//     res.status(200).json({
//         message:"user login successfully",
//         foodPatner:{
//            _id: foodPatner._id,
//         fullName: foodPatner.fullName,
//         email: foodPatner.email
//         }

//     })
  

// }

// async function loginfoodPatner(req,res) {
//     const {email,password}=req.body
//     const foodPatner=await foodPatnerModel.findOne({
//         email
//     })
//     if(!foodPatner){
//         return res.status(400).json({
//             message:"Invalid email or password"
//         })
//     }

//     const isPasswordValid=await bcrypt.compare(password,foodPatner.password);
//     if(!isPasswordValid){
//          return res.status(400).json({
//             message:"Invalid email or password"
//         })

//     }
//     const token =jwt.sign({
//         id:foodPatner._id,
//     },process.env.JWT_SECRET)

//     res.status(200).json({
//         message:"user login successfully",
//         foodPatner:{
//            _id: foodPatner._id,
//         fullName: foodPatner.fullName,
//         email: foodPatner.email
//         }

//     })

// }

// async function logoutfoodPatner(req,res) {
    
//     res.clearCookie("token");
//     res.status(200).json({
//         message:"foodPatner successfully logout"
//     })
// };



// module.exports={
//     registerUser,loginUser, logoutUser,resgisterfoodPatner,loginfoodPatner,logoutfoodPatner
// }


const userModel = require('../models/user.model.js');
const foodPatnerModel = require('../models/foodpatner.model.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function registerUser(req, res) {
    const { fullName, email, password } = req.body;

    const isUserAlreadyExists = await userModel.findOne({ email });
    if (isUserAlreadyExists) {
        return res.status(400).json({ message: "user already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        fullName,
        email,
        password: hashPassword,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000, // 1 day
        // secure: false, // use true if HTTPS
    });

    res.status(201).json({
        message: "user registered successfully",
        user: {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
        },
    });
}

async function loginUser(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
        // secure: false,
    });

    res.status(200).json({
        message: "user login successfully",
        user: {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
        },
    });
}

async function logoutUser(req, res) {
    res.clearCookie("token", { httpOnly: true });
    res.status(200).json({
        message: "User successfully logout"
    });
}

async function resgisterfoodPatner(req, res) {
    const { fullName, email, password } = req.body;

    const isAccountAlreadyExists = await foodPatnerModel.findOne({ email });
    if (isAccountAlreadyExists) {
        return res.status(400).json({ message: "Email already exist" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const foodPatner = await foodPatnerModel.create({
        fullName,
        email,
        password: hashPassword,
    });

    const token = jwt.sign({ id: foodPatner._id }, process.env.JWT_SECRET);

    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
        // secure: false,
    });

    res.status(200).json({
        message: "user registered successfully",
        foodPatner: {
            _id: foodPatner._id,
            fullName: foodPatner.fullName,
            email: foodPatner.email,
        },
    });
}

async function loginfoodPatner(req, res) {
    const { email, password } = req.body;

    const foodPatner = await foodPatnerModel.findOne({ email });
    if (!foodPatner) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, foodPatner.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: foodPatner._id }, process.env.JWT_SECRET);

    res.cookie("token", token, {
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000,
        // secure: false,
    });

    res.status(200).json({
        message: "user login successfully",
        foodPatner: {
            _id: foodPatner._id,
            fullName: foodPatner.fullName,
            email: foodPatner.email,
        },
    });
}

async function logoutfoodPatner(req, res) {
    res.clearCookie("token", { httpOnly: true });
    res.status(200).json({
        message: "foodPatner successfully logout"
    });
}

module.exports = {
    registerUser, loginUser, logoutUser,
    resgisterfoodPatner, loginfoodPatner, logoutfoodPatner
};


