const mongoose = require("mongoose")

const patientSchema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  disease: String,
  admittedDate: String,
  isAdmitted: { type: Boolean, default: true }
})

module.exports = mongoose.model("Patient", patientSchema)
