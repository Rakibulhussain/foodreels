const express = require('express');
const foodPatnerController = require('../controllers/foodPatnerController.js');
const authMiddleware = require('../middlewares/auth.middleware.js');



const router = express.Router();




//get /api/food/foodPatner/:Id
router.get('/foodPatner/:Id',authMiddleware.authuserMiddleware,
    foodPatnerController.getFoodByFoodPatnerId)


module.exports = router;