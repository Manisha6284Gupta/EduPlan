// routes/adminAuthRoutes.js
import express from "express";
import { adminLogin, registerAdmin} from "../controller/adminAuthController.js";

// import Admin from "../model/Admin.js";

const router = express.Router();

router.post("/admin-register", registerAdmin);
router.post("/admin-login", adminLogin);

// router.get("/me", protect, async (req, res) => {
//     try {
//         const teacher = await Teacher.findById(req.user.id).select("-password");
//         res.json(teacher);
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });
export default router;
