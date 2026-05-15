import * as argon2 from "argon2";
import jwt from "jsonwebtoken";
import User from "../../db/models/user.model.js";

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) return res.status(400).json({ message: "email or username already exists" });

  const hashedPassword = await argon2.hash(password);
  const user = await User.create({ username, email, password: hashedPassword });

  return res.status(201).json({
    message: "account created",
    profileLink: user.profileLink,
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "invalid credentials" });

  const isMatch = await argon2.verify(user.password, password);
  if (!isMatch) return res.status(400).json({ message: "invalid credentials" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

  return res.status(200).json({
    message: "logged in",
    token,
    user: {
      username: user.username,
      profileLink: user.profileLink,
    },
  });
};
