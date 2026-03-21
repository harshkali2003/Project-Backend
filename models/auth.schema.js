const mongoose = require("mongoose");
const authSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
        lowercase : true,
    },
    email : {
        type : String,
        unique : true,
        trim : true,
        required : true,
        lowercase : true,
    },
    password : {
        type : String,
        required : true,
    },
} , {timestamps : true});

module.exports = mongoose.model("User" , authSchema);