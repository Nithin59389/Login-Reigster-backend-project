const jwt = require('jsonwebtoken');
const User = require('../models/user');

const protect = async (req, res, next) => {
  let token;

  const authHeader = req.headers.authorization;
  console.log("Auth header:", authHeader);

  if (authHeader && authHeader.startsWith("Bearer")) {
    token = authHeader.split(" ")[1];

    // remove quotes
    token = token.replace(/"/g, "");

    console.log("Token to verify:", token);

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // 🔥 FINAL FIX HERE
      req.user = await User.findById(decoded.id).select("-password");

      next();
    } catch (error) {
      console.error("Auth middleware error:", error);
      res.status(401).json({ message: "Not authorized, invalid token" });
    }
  } else {
    res.status(401).json({ message: "No token" });
  }
};

module.exports = protect;