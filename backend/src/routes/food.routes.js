const express =require("express");
const multer=require('multer');
const foodController=require('../controllers/food.controller.js')
const authMiddleware=require('../middlewares/auth.middleware.js');
const { route } = require("./auth.routes.js");


const router=express.Router();

const upload=multer({
    storage:multer.memoryStorage(),
})




// post *api/food/[protected]

router.post('/',authMiddleware.authFoodPatnerMiddleware,upload.single("video"), foodController.createFood)

router.get('/', authMiddleware.authuserMiddleware,foodController.getFoodItems,)

router.post('/like', authMiddleware.authuserMiddleware, foodController.likeFood);

router.post('/save',authMiddleware.authuserMiddleware,foodController.saveFood)


router.get('/saves',authMiddleware.authuserMiddleware,foodController.getSaveFood)

module.exports=router;