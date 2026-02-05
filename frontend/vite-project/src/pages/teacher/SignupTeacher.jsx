import API from "../../api/axios";
import { useState } from "react";
import Footer from "../../components/common/Footer";
import Login from "../../components/common/Login";

const SignupTeacher = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    schoolName: "",
    schoolCode: "",
    phone: "",
    subjects: [],
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const subjectsList = ["Mathematics", "Science", "English", "History"];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const toggleSubject = (subject) => {
    setFormData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
   try{
    const res = await API.post("/teacher/auth/register", formData);
    // localStorage.setItem("token", res.data.token);
    alert("Registration Successful");
   }catch(error){
   alert(error?.response?.data?.message|| "Somthing went wrong");
   }

    // backend integration later
  };

  return (
    <div className="min-h-screen bg-gray-100">
      
      {/* HEADER */}
      <div className="flex justify-between items-center px-10 py-4 bg-white shadow">
        <h1 className="text-2xl font-bold text-blue-600">EduPlan</h1>
        <a href="/login" className="text-blue-600 font-medium">
          Login
        </a>
      </div>

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-50 to-blue-100 px-10 py-10">
        <h2 className="text-3xl font-bold mb-2">
          Sign Up as a Teacher
        </h2>
        <p className="text-gray-600">
          Create your teacher account to manage weekly teaching plans.
        </p>
      </div>
      

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        className="bg-white max-w-5xl mx-auto p-10 mt-8 rounded shadow"
      >
        <div className="grid md:grid-cols-2 gap-6">

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            onChange={handleChange}
            className="input"
            required
          />

          <input
            type="text"
            name="schoolCode"
            placeholder="School Code"
            onChange={handleChange}
            className="input"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            onChange={handleChange}
            className="input"
            required
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="input"
          />

          <input
            type="text"
            name="schoolName"
            placeholder="School Name"
            onChange={handleChange}
            className="input"
          />

          {/* SUBJECT MULTI SELECT */}
          <div>
            <p className="text-sm font-medium mb-2">
              Select Subjects (multiple)
            </p>
            <div className="flex flex-wrap gap-2">
              {subjectsList.map((subject) => (
                <button
                  type="button"
                  key={subject}
                  onClick={() => toggleSubject(subject)}
                  className={`px-3 py-1 rounded border ${
                    formData.subjects.includes(subject)
                      ? "bg-blue-600 text-white"
                      : "bg-white"
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>

          <input
            type="password"
            name="password"
            placeholder="Create Password"
            onChange={handleChange}
            className="input"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            className="input"
            required
          />
        </div>

        {/* TERMS */}
        <div className="mt-6 flex items-center gap-2">
          <input
            type="checkbox"
            name="agree"
            onChange={handleChange}
            required
          />
          <span className="text-sm">
            I agree to the{" "}
            <span className="text-blue-600">Terms of Service</span> and{" "}
            <span className="text-blue-600">Privacy Policy</span>
          </span>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="mt-6 bg-blue-600 text-white px-8 py-3 rounded"
        >
          Sign Up
        </button>

        <p className="text-sm mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600">
            Login here
          </a>
        </p>
      </form>
      <Footer/>

    </div>
  );
};

export default SignupTeacher;
