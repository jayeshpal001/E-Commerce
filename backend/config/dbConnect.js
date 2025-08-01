const mongoose = require('mongoose');

const dbConnect = async ()=>{
   try {
     const db = await mongoose.connect(process.env.MONGO_URL); 
     console.log("Db Connect successfully");
     
   } catch (error) {
    console.error(error.message);
   }
}
module.exports = dbConnect; 
