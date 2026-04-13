 // Load environment variables
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors({origin: "*",}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch((err) => console.log("Connection Error ❌", err));

// Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
});

// Model
const User = mongoose.model("User", userSchema);

// POST API
app.post("/submit", async (req, res) => {
  try {
    const { name, email } = req.body;

    const newUser = new User({ name, email });
    await newUser.save();

    res.send("Data saved successfully 🎉");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error saving data ❌");
  }
});

// GET API (optional – to check data)
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
