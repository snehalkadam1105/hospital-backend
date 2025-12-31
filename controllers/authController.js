const User = require("../models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const SECRET = "secret123"

exports.register = async (req, res) => {
  const { name, email, password } = req.body
  const userExist = await User.findOne({ email })
  if (userExist) return res.status(400).json({ message: "User exists" })

  const hashed = await bcrypt.hash(password, 10)
  await User.create({ name, email, password: hashed })
  res.json({ message: "Registered successfully" })
}

exports.login = async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })
  if (!user) return res.status(400).json({ message: "Invalid credentials" })

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) return res.status(400).json({ message: "Invalid credentials" })

  const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1d" })
  res.json({ token })
}
