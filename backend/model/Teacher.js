import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema(
    {
        fullName: {type: String, required:true},
        email:{type: String, required:true},
        schoolName:String,
        schoolCode:String,
        phone:String,
        subjects:[String],
        password:{type:String, required:true},
        role:{type :String, default:"teacher"},

    },
    {
        timestamps:true
    }
);

const Teacher = mongoose.model("Teacher", teacherSchema);
export default Teacher;