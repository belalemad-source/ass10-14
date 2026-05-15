import { Router } from "express";
import { sendMessage, markAsRead } from "./messages.controller.js";
import authMiddleware from "../../middleware/auth.middleware.js";

const messagesRouter = Router();

messagesRouter.post("/send/:profileLink", sendMessage);
messagesRouter.patch("/read", authMiddleware, markAsRead);

export default messagesRouter;
