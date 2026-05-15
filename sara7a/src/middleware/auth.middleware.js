import jwt from "jsonwebtoken";
import User from "../db/models/user.model.js";

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "no token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ message: "user not found" });

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "invalid token" });
  }
};

export default authMiddleware;
