const express = require("express")
const router = express.Router()
const auth = require("../middleware/authMiddleware")
const {
  addPatient,
  getPatients,
  updatePatient,
  deletePatient
} = require("../controllers/patientController")

router.post("/add", auth, addPatient)
router.get("/", auth, getPatients)
router.put("/:id", auth, updatePatient)
router.delete("/:id", auth, deletePatient)

module.exports = router
