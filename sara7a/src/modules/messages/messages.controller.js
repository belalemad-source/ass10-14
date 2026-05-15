import Message from "../../db/models/message.model.js";
import User from "../../db/models/user.model.js";

export const sendMessage = async (req, res) => {
  const { content } = req.body;

  if (!content || content.trim().length === 0)
    return res.status(400).json({ message: "message cannot be empty" });

  if (content.length > 500)
    return res.status(400).json({ message: "message too long" });

  const receiver = await User.findOne({ profileLink: req.params.profileLink });
  if (!receiver) return res.status(404).json({ message: "user not found" });

  if (!receiver.allowMessages)
    return res.status(403).json({ message: "this user is not accepting messages" });

  await Message.create({ receiver: receiver._id, content: content.trim() });

  return res.status(201).json({ message: "message sent" });
};

export const markAsRead = async (req, res) => {
  await Message.updateMany({ receiver: req.user._id, isRead: false }, { isRead: true });
  return res.status(200).json({ message: "all messages marked as read" });
};
