//import const
import {BrowserRouter, Routes, Route} from "react-router-dom"

// import common  pages
import LandingPage from "./pages/LandingPage"
import Login from "./components/common/Login"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Features from "./pages/Features"
import ProtectedRoute from "./components/common/ProtectedRoute"


// import teacher pages
import TeacherDashboard from "./pages/teacher/TeacherDashboard"
import SignupTeacher from "./pages/teacher/SignupTeacher"
import EditProfileMainPage from "./pages/teacher/EditProfile/EditProfileMainPage"
import SettingMainPage from "./pages/teacher/Setting/SettingMainPage"
import WeeklyPlansMainPage from "./pages/teacher/PrepareWeeklyPlans/WeeklyPlansMainPage"
import ProfileMainPage from "./pages/teacher/Profile/ProfileMainPage"



//import admin pages
import SignupAdmin from "./pages/admin/SignupAdmin"
import AdminLogin from "./pages/admin/AdminLogin"
import AdminDashboard from "./pages/admin/AdminDashboard"



function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* common routes */}
         <Route path="/" element={<LandingPage/>}/>
         <Route path="/about" element={<About/>}/>
         <Route path="/contact" element={<Contact/>}/>
         <Route path="/features" element={<Features/>}/>




         {/* teacher */}
         <Route path ="/login" element={<Login/>}/>
         <Route path="/signup" element={<SignupTeacher/>}/>
         <Route
           path="/teacher/TeacherDashboard"
           element = {
            <ProtectedRoute role = "teacher">
              <TeacherDashboard/>
            </ProtectedRoute>
           }
           />
           {/* <Route path="/signup/teacher" element={<SignupTeacher />} /> */}
           <Route path="/teacher/profile" element={<ProfileMainPage/>}/>
           <Route path="/teacher/edit-profile" element={<EditProfileMainPage/>}/>
           <Route path="/teacher/setting" element={<SettingMainPage/>}/>
           <Route path="/teacher/weekly-plans" element={<WeeklyPlansMainPage/>}/>







         {/* admin */}
         <Route path ="/admin-login" element={<AdminLogin/>}/>
         <Route path="/admin-signup" element={<SignupAdmin/>}/>

         <Route
         path = "/admin/AdminDashboard"
         element = {
          <ProtectedRoute role = "admin">
           <AdminDashboard/>
          </ProtectedRoute>

          }
          />

          

           
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
