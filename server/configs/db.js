import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => console.log('Database Connected'));
console.log("Connecting to MongoDB with URI:", process.env.MONGO_URI);

        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

    } catch (error) {
        console.error("MongoDB connection error:", error.message);
        process.exit(1); // Stop server if DB connection fails
    }
};

export default connectDB;
