import dns from 'dns';
import mongoose from 'mongoose';

if (process.env.NODE_ENV !== 'production') {
    dns.setServers(['1.1.1.1', '8.8.8.8']);
}

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URL, {
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        return conn;
    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        process.exit(1);
    }
}
