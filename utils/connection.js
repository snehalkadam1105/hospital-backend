const mongoose = require("mongoose")

const connectDB = async () => {
  await mongoose.connect("mongodb+srv://snehalkadam3790_db_user:snehal3790@cluster0.froebjq.mongodb.net/?appName=Cluster0")
  console.log("MongoDB Connected")
}

module.exports = connectDB
