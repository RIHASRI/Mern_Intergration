
const express = require("express");
const ProductRoute = require("./routes/ProductRoute");
const dotenv = require("dotenv");
const connectdb = require("./config/db");
const cors = require("cors");

dotenv.config();
connectdb();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("E-commerce Backend is Running Successfully!");
});

// API routes
app.use("/sleeping", ProductRoute);
app.use("/api", ProductRoute);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date() });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
