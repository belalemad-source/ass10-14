import { Router } from "express";
import { getProfile, updateProfile, getMyMessages, deleteMessage } from "./user.controller.js";
import authMiddleware from "../../middleware/auth.middleware.js";

const userRouter = Router();

userRouter.get("/profile/:profileLink", getProfile);
userRouter.patch("/profile", authMiddleware, updateProfile);
userRouter.get("/messages", authMiddleware, getMyMessages);
userRouter.delete("/messages/:id", authMiddleware, deleteMessage);

export default userRouter;
