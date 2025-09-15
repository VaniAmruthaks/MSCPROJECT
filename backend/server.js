const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

const authRoutes=require('./routes/authRoutes')

// Middleware
app.use(cors({
  origin: "http://localhost:3000"
}));

app.use(express.json());
app.use('/api/auth',authRoutes)
// Test route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from backend" });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => console.log(`🚀 Server running on port ${PORT}`));
