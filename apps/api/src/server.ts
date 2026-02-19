import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { connectDB } from "./config/db";
import authRoutes from "./routes/auth.routes";
import adminRoutes from "./routes/admin.routes";
import inviteRoutes from "./routes/invite.routes";
import paymentRoutes from "./routes/payment.routes";
import productRoutes from './routes/product.routes';
import signupFormRoutes from './routes/signup-form.routes';
import memberRoutes from "./routes/member.routes";
import userRoutes from "./routes/user.routes";
import classRoutes from "./routes/class.routes";
import checkinRoutes from "./routes/checkin.routes";
import importRoutes from './routes/import.routes';


dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true
    })
);

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/invites", inviteRoutes);
app.use("/api/payments", paymentRoutes);
app.use('/api/products', productRoutes);
app.use('/api/signup-forms', signupFormRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/users", userRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/checkins", checkinRoutes);
app.use('/api/import', importRoutes);


app.listen(process.env.PORT, () =>
    console.log(`API running on port ${process.env.PORT}`)
);
