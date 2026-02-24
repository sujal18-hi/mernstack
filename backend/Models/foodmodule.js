const mongoose = require("mongoose")

const foodSchema = mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    category:String,
    image:String,
})

const FOODITEM = mongoose.model("fooditem", foodSchema)

module.exports = FOODITEM