const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
        family: 4  // Force IPv4
    })
    console.log("Connected to DB");
}

module.exports = connectDB;