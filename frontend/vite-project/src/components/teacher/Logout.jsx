import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
// import { Cookie } from 'lucide-react';
import Cookies from "js-cookie";
function Logout() {
    const navigate = useNavigate();

    useEffect(() => {
        Cookies.remove("token");
        Cookies.remove("user");
        navigate("/login", {replace:true});


    })
  return null;
}

export default Logout

