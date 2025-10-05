const foodPatnerModel = require('../models/foodpatner.model.js');
const foodModel = require('../models/food.model.js');

async function getFoodByFoodPatnerId(req,res){
    const foodPatnerId=req.params.Id;

    const foodPatner=await foodPatnerModel.findById(foodPatnerId);
    const foodItemsByFoodPatner=await foodModel.find({foodPatner:foodPatnerId});
    if(!foodPatner){
        return res.status(404).json({message:"foodPatner not found"})
    }
    res.status(200).json({
        message:"foodPatner found",
        foodPatner,
        foodPatner:{
            ...foodPatner.toObject(),
          foodItems:foodItemsByFoodPatner
        }
    })
    

}

module.exports={
    getFoodByFoodPatnerId
}