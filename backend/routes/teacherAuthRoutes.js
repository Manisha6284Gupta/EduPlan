import {
    registerTeacher,
    loginTeacher,

} from "../controller/teacherAuthController.js"


import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js"; // JWT verify middleware
import Teacher from "../model/Teacher.js";

const router = Router();

router.post("/register", registerTeacher);
router.post("/login", loginTeacher);

// NEW ROUTE
router.get("/me", protect, async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.user.id).select("-password");
        res.json(teacher);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
