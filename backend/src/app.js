//create server

const express = require('express');
const cookieParser=require('cookie-parser');

const authRoutes=require('./routes/auth.routes.js');
const foodRoutes=require('./routes/food.routes.js')

const foodPatnerRoutes=require('./routes/foodPatner.route.js')

const foodPatnerModel = require('./models/foodpatner.model.js');
const cors=require('cors');


const app=express();
app.use(cookieParser());

app.use(express.json());
app.use(cors({
    origin:["http://localhost:5173"],
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}))


app.get("/",(req,res)=>{
    res.send("hello i am starting .........")
})




app.use('/api/auth',authRoutes);
app.use('/api/food',foodRoutes);
app.use('/api/food',foodPatnerRoutes);






module.exports =app;