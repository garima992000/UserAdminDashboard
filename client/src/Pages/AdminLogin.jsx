import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../CSS/form.css";
import { adminLogin } from "../Services/User/AdminServices";
import { toast } from "react-toastify";
const AdminLogin = () => {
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
    const response = await adminLogin(formData);
    const { message, status, jwtToken } = response;
    if (status === true) {
      toast.success(message);
      localStorage.setItem("AdminToken", jwtToken);
      setTimeout(() => {
        navigate("/admin/dashboard");
      });
    } else {
      toast.error(message);
    }
  };

  return (
    <div className="signup-container">
      <h1>Admin Log In</h1>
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
      </form>
    </div>
  );
};

export default AdminLogin;
