import Teacher from "../model/Teacher.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"

// Register

export const registerTeacher = async (req, res) => {
    try{
        const {fullName, email, password, schoolName, subjects} = req.body;

        const exists = await Teacher.findOne({email});

        if(exists){
            return res.status(400).json({message: "Teacher already exists"});
        }
        const hashpassword = await bcrypt.hash(password, 10);
         const teacher = await Teacher.create({
            fullName,
            email,
            password: hashpassword,
            schoolName,
            subjects,
         });

         res.status(201).json({
            message:"Teacher registered successfully",
            teacherId: teacher._id,

         })

    }
    catch(error){
        res.status(500).json({message:error.message});

    }
}

// Login

export const loginTeacher = async (req, res) =>{

    try{
        const {email, password} = req.body;
        console.log(req.body);
        const teacher = await Teacher.findOne({email});
        if(!teacher){
            return res.status(400).json({message:"Invalid credentials"});

        }

        const isMatched = await bcrypt.compare(password, teacher.password);
        if(!isMatched)
        {
            return res.status(400).json({message:"Invalid creadentials"});
        }
        const token = jwt.sign(
            {id: teacher._id, role:teacher.role},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        );

        // set cookie
        res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
});

return res.status(200).json({
  message: "Login successful",
  user: {
    id: teacher._id,
    email: teacher.email,
    role: teacher.role,
  },
});


   }
    catch(error){
        res.status(500).json({message:error.message});

    }

}
    
