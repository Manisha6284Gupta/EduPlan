import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import teacherAuthRoutes from "./routes/teacherAuthRoutes.js"
import adminAuthRoutes from "./routes/adminAuthRoutes.js"
import cookieParser from "cookie-parser";

dotenv.config();
connectDB();

const app = express();

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(express.json());
app.use(cookieParser());
app.use("/api/teacher/auth", teacherAuthRoutes);
app.use("/api/admin/auth", adminAuthRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server is running on PORT ${PORT}`));


