const express = require("express")
const cors = require("cors")
const connectDB = require("./utils/connection")

const authRoute = require("./routes/authRoute")
const patientRoute = require("./routes/patientRoute")

const app = express()
app.use(express.json())
app.use(cors())

app.use("/auth", authRoute)
app.use("/patient", patientRoute)

connectDB()
app.listen(8085, () => console.log("Server running on 8085"))
