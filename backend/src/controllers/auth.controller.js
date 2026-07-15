const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { readData } = require("../utils/jsonStore");

const FILE = "admins.json";

exports.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const admins = readData(FILE);
  const admin = admins.find((a) => a.email === email.toLowerCase());

  if (!admin) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const match = await bcrypt.compare(password, admin.passwordHash);
  if (!match) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  const token = jwt.sign(
    { id: admin.id, email: admin.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  res.json({ token, email: admin.email });
};

exports.me = (req, res) => {
  res.json({ id: req.admin.id, email: req.admin.email });
};
