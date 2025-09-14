const mongoose = require("mongoose");

// MongoDB URI
const MONGO_URI = "mongodb://127.0.0.1:27017/gujaratTourism"; // Change if using Atlas

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1); // Exit process with failure
  }
};

// Export the function
module.exports = connectDB;
