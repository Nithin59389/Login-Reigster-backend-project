const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ This parses incoming JSON bodies
app.use(express.json());

// routes
app.use("/api/users", authRoutes);

connectDB();
app.use(cors());

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});