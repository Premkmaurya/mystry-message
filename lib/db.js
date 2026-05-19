import mongoose from "mongoose";

const connection = {};

export const connectDB = async () => {
    try {
        if(connection.isConnected) {
            console.log("Already connected to MongoDB");
            return;
        }

        const db = await mongoose.connect(process.env.MONGODB_URI);

        connection.isConnected = db.connections[0].readyState;

        console.log("Connected to MongoDB");
        
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1);
    }
}