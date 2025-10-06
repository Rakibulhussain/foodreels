
// //server start//npx nodemon server.js

// const app =require('./src/app.js');
// const connectDB = require('./src/db/db.js');
// require('dotenv').config();

// connectDB();


//  if (process.env.NODE_ENV !== 'production') {
//     app.listen(3000,()=>{
//     console.log("Server is running on port 3000");
// })
//  }
// //export server for vercel

// export default server;

const app = require('./src/app.js');
const connectDB = require('./src/db/db.js');
require('dotenv').config();

connectDB();

// Use the environment's assigned port, default to 3000 if not set
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = server;
