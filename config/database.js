import mongoose from "mongoose";

const connectDatabase = async () => {
    try {
        const conn = await mongoose.connect(process.env.CLOUD_MONGO_URI, {
            serverSelectionTimeoutMS: 5000,
            socketTimeoutMS: 45000,
        });
        console.log("Database connected");
        return conn;
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

export { connectDatabase };
export default mongoose;
