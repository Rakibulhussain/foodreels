const foodPatnerModel=require('../models/foodpatner.model.js');
const userModel=require('../models/user.model.js');

const jwt=require('jsonwebtoken');


async function authFoodPatnerMiddleware(req,res,next) {

    const token=req.cookies.token;
    if(!token){
      return  res.status(401).json({
            message:"please login fisrt"
        })
    }

    try {
       const decoded= jwt.verify(token,process.env.JWT_SECRET)

       const foodPatner=await foodPatnerModel.findById(decoded.id);
       req.foodPatner=foodPatner

       next();

        
    } catch (error) {
        return res.status(401).json({
            message:"invalid token"
        })
    }

}

// function authuserMiddleware(req, res, next) {
//     // 1. Try to read from cookies
//     let token = req.cookies.token;
//     // 2. Otherwise, try Authorization header
//     if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
//         token = req.headers.authorization.split(" ")[1];
//     }
//     if (!token) {
//         return res.status(401).json({ message: "No token, authorization denied" });
//     }
//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = decoded;
//         next();
//     } catch (e) {
//         return res.status(401).json({ message: "invalid token" });
//     }
// }


async function authuserMiddleware(req, res, next) {
    let token = req.cookies.token;
    if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
        token = req.headers.authorization.split(" ")[1];
    }
    if (!token) {
        return res.status(401).json({ message: "No token, authorization denied" });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Here, fetch the user using the id in your JWT (decoded.id or decoded._id)
        const user = await userModel.findById(decoded.id || decoded._id);
        if (!user) return res.status(401).json({ message: "User not found" });
        req.user = user; // Assign real user document
        next();
    } catch (e) {
        return res.status(401).json({ message: "invalid token" });
    }
}



module.exports={
 authFoodPatnerMiddleware ,authuserMiddleware  
}