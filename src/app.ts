import express from 'express';
import cors from 'cors';
import { logger } from './middlewares/logger.middleware';
import userRouter from './routes/user.routes'
import { errorMiddleware } from './middlewares/error.middleware';
import { connectDB } from "./config/db";

const app = express();

app.use(cors());
app.use(express.json());
app.use(logger);
app.use("/user", userRouter);
app.use(errorMiddleware);

connectDB();

export default app;
