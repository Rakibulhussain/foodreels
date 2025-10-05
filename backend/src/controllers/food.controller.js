const foodModel = require('../models/food.model');
const storageService = require('../services/storage.service');
const { v4: uuidv4 } = require('uuid');
const foodPatnerModel = require('../models/foodpatner.model.js');
const likeModel = require('../models/likes.mode.js');
const saveModel = require('../models/save.model.js');

// Create a food item with robust error checking
async function createFood(req, res) {
    try {
        if (!req.file || !req.file.buffer) {
            return res.status(400).json({ message: 'No video file uploaded.' });
        }
        if (!req.foodPatner || !req.foodPatner._id) {
            return res.status(400).json({ message: 'Food partner not found.' });
        }
        if (!req.body.name || !req.body.description) {
            return res.status(400).json({ message: 'Missing required fields.' });
        }

        const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuidv4());

        const foodItem = await foodModel.create({
            name: req.body.name,
            description: req.body.description,
            video: fileUploadResult.url,
            foodPatner: req.foodPatner._id
        });

        res.status(201).json({
            message: "food created successfully",
            food: foodItem
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
}

// Get all food items
async function getFoodItems(req, res) {
    try {
        const foodItems = await foodModel.find({});
        res.status(200).json({
            message: "food items fetched successfully",
            foodItem: foodItems
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error", error: err.message });
    }
}

// Like or unlike food
async function likeFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;
    if (!foodId || !user) {
      return res.status(400).json({ message: "Missing required fields." });
    }
    const isAlreadyLiked = await likeModel.findOne({ user: user._id, food: foodId });
    let updatedFood;

    if (isAlreadyLiked) {
      await likeModel.deleteOne({ _id: isAlreadyLiked._id });
      await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });
    } else {
      await likeModel.create({ user: user._id, food: foodId });
      await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } });
    }

    // Fetch updated like count
    updatedFood = await foodModel.findById(foodId);

    return res.status(200).json({
      message: isAlreadyLiked ? "food unliked successfully" : "food liked successfully",
      likeCount: updatedFood.likeCount // <-- This is essential for frontend
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
}



// Save or unsave food
// Save or unsave food (backend)
async function saveFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;
    if (!foodId || !user) {
      return res.status(400).json({ message: "Missing required fields." });
    }

    const isAlreadySaved = await saveModel.findOne({
      user: user._id,
      food: foodId
    });

    let updatedFood;

    if (isAlreadySaved) {
      await isAlreadySaved.deleteOne({ _id: isAlreadySaved._id });
      // Decrement bookmark count
      await foodModel.findByIdAndUpdate(foodId, { $inc: { bookmarkCount: -1 } });
    } else {
      await saveModel.create({
        user: user._id,
        food: foodId
      });
      // Increment bookmark count
      await foodModel.findByIdAndUpdate(foodId, { $inc: { bookmarkCount: 1 } });
    }

    // Fetch updated bookmark count
    updatedFood = await foodModel.findById(foodId);

    return res.status(200).json({
      message: isAlreadySaved ? "food unsaved successfully" : "food saved successfully",
      bookmarkCount: updatedFood.bookmarkCount // <-- Send to frontend—very important!
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
}



async function getSaveFood(req, res) {
    const user = req.user;

    const saves = await saveModel.find({ user: user._id }).populate('food');
    if(!saves || saves.length===0){
        return res.status(404).json({message:"No saved food found"})
    }
    res.status(200).json({message:"Saved food fetched successfully",saves})
}

module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    getSaveFood,
};
