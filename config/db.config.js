const mongoose = require("mongoose");
require("dotenv").config();

const URI = process.env.MONGODB_URI;

mongoose.connect(URI)
    .then(() => {
        console.log("Connected");
    })
    .catch((err) => {
        console.log("Error", err);
    })