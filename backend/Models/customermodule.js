const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    fullname:String,
    email:String,
    password:String
})

const CUSTOMER = mongoose.model("Customer", userSchema)
module.exports = CUSTOMER