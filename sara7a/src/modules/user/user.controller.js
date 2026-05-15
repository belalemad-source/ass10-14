import User from "../../db/models/user.model.js";
import Message from "../../db/models/message.model.js";

export const getProfile = async (req, res) => {
  const user = await User.findOne({ profileLink: req.params.profileLink }).select(
    "username bio profilePic allowMessages profileLink"
  );
  if (!user) return res.status(404).json({ message: "user not found" });

  return res.status(200).json({ user });
};

export const updateProfile = async (req, res) => {
  const { bio, allowMessages } = req.body;

  const updated = await User.findByIdAndUpdate(
    req.user._id,
    { bio, allowMessages },
    { new: true }
  ).select("username bio allowMessages profileLink");

  return res.status(200).json({ message: "profile updated", user: updated });
};

export const getMyMessages = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 20;
  const skip = (page - 1) * limit;

  const messages = await Message.find({ receiver: req.user._id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const total = await Message.countDocuments({ receiver: req.user._id });

  return res.status(200).json({ messages, total, page });
};

export const deleteMessage = async (req, res) => {
  const message = await Message.findOne({ _id: req.params.id, receiver: req.user._id });
  if (!message) return res.status(404).json({ message: "message not found" });

  await message.deleteOne();
  return res.status(200).json({ message: "deleted" });
};
