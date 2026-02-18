import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () : Promise<void> => {
    try {
        const mongoURI = process.env.MONGO_URI;
        await mongoose.connect(mongoURI!);
        console.log("Connected to MongoDB Atlas");
    } catch (error) {
        console.log("Error connecting to MongoDB Atlas:", error);
        process.exit(1);
    }
};