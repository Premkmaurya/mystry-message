import mongoose from "mongoose";

const connection = {};

export const connectDB = async () => {
    try {
        if(connection.isConnected) {
            console.log("Already connected to MongoDB");
            return;
        }

        const uri = process.env.MONGODB_URI || process.env.MONGO_URI;
        if (!uri) {
            throw new Error("MongoDB connection string is missing in environment variables");
        }
        const db = await mongoose.connect(uri);

        connection.isConnected = db.connections[0].readyState;

        console.log("Connected to MongoDB");
        
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
}