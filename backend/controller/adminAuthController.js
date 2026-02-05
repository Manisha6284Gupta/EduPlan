// controllers/adminAuthController.js
import Admin from "../model/Admin.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const registerAdmin = async (req, res) => {
    try{
        const { email, password} = req.body;

        const exists = await Admin.findOne({email});

        if(exists){
            return res.status(400).json({message: "Admin already exists"});
        }
        const hashpassword = await bcrypt.hash(password, 10);
         const admin = await Admin.create({
            
            email,
            password: hashpassword
         });

         res.status(201).json({
            message:"Admin registered successfully",
            teacherId: teacher._id,

         })

    }
    catch(error){
        res.status(500).json({message:error.message});

    }
}





export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    res.json({
      success: true,
      message: "Admin login successful"
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
