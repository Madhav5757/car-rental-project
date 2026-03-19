import dotenv from "dotenv";
dotenv.config(); // MUST be first

import express from "express";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import imagekit from "./configs/imageKit.js"; // <- now env variables are loaded

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Server is running'));
app.use('/api/user', userRouter);
app.use('/api/owner', ownerRouter);
app.use('/api/booking', bookingRouter);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        console.log("IMAGEKIT_PUBLIC_KEY =", process.env.IMAGEKIT_PUBLIC_KEY); // DEBUG
        await connectDB();
        app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
};

startServer();
