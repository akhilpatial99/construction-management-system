require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const CustomerRouter = require("./routes/customerRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Fix CORS (allow all for now)
app.use(cors());

// MongoDB Atlas connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log(" MongoDB Connected");
  })
  .catch((err) => {
    console.log(" MongoDB Error:", err);
  });

// Routes
app.use("/customers", CustomerRouter);

// Test route
app.get("/", (req, res) => {
  res.send(" Server is running...");
});

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});