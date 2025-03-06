const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async() => {
    await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        }).then(() => console.log("MongoDB Connected"))
        .catch((error) => console.error('Error In MongoDB Connection', error));
}

module.exports = connectDB;