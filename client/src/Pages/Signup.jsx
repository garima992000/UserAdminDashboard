import React, { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import "../CSS/form.css";
import { signupUser } from "../Services/User/UserServices";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const fromAdmin = location.state?.fromAdmin || false;
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = async (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    const response = await signupUser(formData);
    const { message, status } = response;
    if (status === true) {
      toast.success(message);
      if (fromAdmin) {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/login");
      }
    } else {
      toast.error(message);
    }
  };
  return (
    <div className="signup-container">
      <h1>Sign Up</h1>
      <form className="signup-form">
        <label htmlFor="username">Username</label>
        <input
          type="text"
          id="username"
          name="username"
          placeholder="Enter username"
          onChange={handleChange}
          value={formData.username}
        />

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
          Sign Up
        </button>
        <p className="form-switch">
          Don't have an account? <Link to="/user/login">LogIn</Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;
