import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(process.env.MONGODB_URI)
        console.log(`connection initiated DB host: ${connectionInstance.connection.host}`)
    } catch (error) {
        console.error("connection failed",error);
        process.exit(1);
    }
}