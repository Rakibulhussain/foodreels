const mongoose=require('mongoose');

const foodSchema=new mongoose.Schema({

   name:{
    type:String,
    require:true
   },

   video:{
   type:String,
   require:true
   },
   description:{
    type:String
   },
   foodPatner:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"foodpatner"
   },
       likeCount: {
        type: Number,
        default: 0
    },
    savesCount: {
        type: Number,
        default: 0
    },
      likedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  bookmarkedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    bookmarkCount: {
  type: Number,
  default: 0
}



},{timestamps:true})

const foodModel=mongoose.model("food",foodSchema);

module.exports=foodModel;