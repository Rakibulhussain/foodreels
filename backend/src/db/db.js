//mongodb+srv://rakibulhussain1100:rakibulhussain1100@cluster0.yv7og8v.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
//conection db

const  mongoose=require("mongoose");


function connectDB(){
    // mongoose.connect("mongodb+srv://rakibulhussain1100:rakibulhussain1100@cluster0.yv7og8v.mongodb.net/foodreels")
    mongoose.connect(process.env.MONGOODB_URL)
    .then(()=>{
        console.log("MongoDB connectd");
    })
    .catch((error)=>{
        console.log("Mngoodb connection error:",error);

    })
}


module.exports =connectDB;