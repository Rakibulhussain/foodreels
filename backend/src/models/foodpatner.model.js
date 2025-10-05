const mongoose=require('mongoose');

const foodPatnerSchema=new mongoose.Schema({

    fullName:{
        type:String,
        require:true
    },
     email:{
        type:String,
        require:true
    },
     password:{
        type:String,
        require:true
       
    },
   likeCount:{
    type:Number,
    default:0
   }
},{timestamps:true})

const foodPatnerModel=mongoose.model("foodPatner",foodPatnerSchema);

module.exports=foodPatnerModel;