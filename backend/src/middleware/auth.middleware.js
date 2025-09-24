import jwt from "jsonwebtoken";

// Authenticate token
export const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    console.log("Authentication failed: No token provided");
    return res.status(401).json({ message: "Authentication required" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      id: decoded.userId, 
      email: decoded.email,
      name: decoded.name,
    };
    next();
  } catch (error) {
    console.log(`Authentication failed: ${error.message}`);
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
