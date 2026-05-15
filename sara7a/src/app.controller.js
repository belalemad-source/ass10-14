import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import connectDB from "./db/connection.js";
import authRouter from "./modules/auth/auth.router.js";
import userRouter from "./modules/user/user.router.js";
import messagesRouter from "./modules/messages/messages.router.js";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
});

const bootstrap = async (app, express) => {
  app.use(express.json());
  app.use(cors());
  app.use(morgan("dev"));
  app.use(helmet());
  app.use(limiter);

  await connectDB();

  app.use("/auth", authRouter);
  app.use("/user", userRouter);
  app.use("/messages", messagesRouter);

  app.use((req, res) => {
    res.status(404).json({ message: "route not found" });
  });

  app.use((err, req, res, next) => {
    res.status(err.status || 500).json({ message: err.message || "something went wrong" });
  });
};

export default bootstrap;
