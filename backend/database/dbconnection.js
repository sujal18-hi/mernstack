const mongoose = require("mongoose");

function dbConnect() {
  mongoose
    .connect("mongodb://localhost:27017/BCAQuickBite")
    .then(function () {
      console.log("Connected to MongoDB successfully");
    })
    .catch(function () {
      console.log("Error connecting to MongoDB:");
    });
}

// const userSchema = mongoose.Schema({
//     fullname:String,
//     email:String,
//     password:String
// })

// const CUSTOMER = mongoose.model("Customer", userSchema)

// const foodSchema = mongoose.Schema({
//     name:String,
//     price:Number,
//     description:String,
//     Image:String,
// })

// const FOODITEM = mongoose.model("fooditem", foodSchema)

module.exports = dbConnect;
