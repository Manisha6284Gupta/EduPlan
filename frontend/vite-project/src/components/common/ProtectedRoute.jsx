// import React from 'react'
// import { Navigate } from 'react-router-dom'
// const  ProtectedRoute = ({children, role}) => {
//     const user = JSON.parse(localStorage.getItem("user"));

//     if (!user) return <Navigate to="/" />;

//     if (role && user.role != role) return <Navigate to ="/" />;

//     return children;

// };

// export default ProtectedRoute

import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

const ProtectedRoute = ({ children, role }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/teacher/auth/me", {
        withCredentials: true, // REQUIRED for cookies
      })
      .then(res => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(() => {
        setUser(null);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading...</p>;

  if (!user) return <Navigate to="/login" />;

  if (role && user.role.toLowerCase() !== role.toLowerCase()) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default ProtectedRoute;


