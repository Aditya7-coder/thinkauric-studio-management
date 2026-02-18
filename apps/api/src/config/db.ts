import mongoose from "mongoose";
mongoose.set("bufferCommands", false);

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI!);
        console.log("MongoDB connected");
    } catch (err) {
        console.error("DB connection failed");
        process.exit(1);
    }
};
