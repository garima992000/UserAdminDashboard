import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import "../CSS/form.css";
import { loginUser } from "../Services/User/UserServices";
import {toast} from 'react-toastify';
const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    const response=await loginUser(formData);
    console.log('User Login==>',response);
    
    const{message,status,jwtToken,isActive}=response;
    if(status===true && isActive===true){
        toast.success(message);
        localStorage.setItem('jwtToken',jwtToken);
        setTimeout(()=>{
            navigate('/user/dashboard')
        })
    }
    else{
        toast.error(message);
    }
  };
  return (
    <div className="signup-container">
      <h1>Log In</h1>
      <form className="signup-form">
        <label htmlFor="email">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Enter email"
          onChange={handleChange}
          value={formData.email}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
          value={formData.password}
        />

        <button type="submit" onClick={handleSubmit}>
          Login
        </button>
        <p className="form-switch">
          Don’t have an account? <Link to="/user/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
