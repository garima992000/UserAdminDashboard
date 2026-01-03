import React, { useEffect, useState } from "react";
import { deleteUser, getAllUsers, updateUser } from "../Services/User/UserServices.js";
import "../CSS/AdminDashboard.css";
import { updateStatus } from "../Services/User/AdminServices.js";
import { Link, useNavigate } from "react-router-dom";
const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const[modal,setmodal]=useState(false);
  const[editUser,setEditUser]=useState({
    username:"",
    email:"",
    password:""
  })
  const navigate = useNavigate();

  const fetchAllUsers = async () => {
    const response = await getAllUsers();
    if (response?.allUsers) {
      setUsers(response.allUsers);
    }
  };
  const handleDelete = async (id) => {
    await deleteUser(id);
    fetchAllUsers();
  };
  const handleToggle = async (user) => {
    const status = user?.isActive ? "false" : "true";
    await updateStatus(user._id, status);
    fetchAllUsers();
  };
  const handleEdit=(data)=>{
    setEditUser(data);
    setmodal(true)
  }
  const handleEditChange=(e)=>{
    const{name,value}=e.target;
    setEditUser((prev)=>({
      ...prev,
      [name]:value
    }))
  }
  
  const handleEditSave=async()=>{
    await updateUser(editUser._id,editUser);
    await fetchAllUsers();
    setmodal(false);
  }
  useEffect(() => {
    fetchAllUsers();
  }, []);

  return (
    <>
    <div>
      <h1>Admin Dashboard</h1>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Username</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              <tr key={user._id}>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.isActive ? "Active" : "Inactive"}</td>
                <td>
                  <button
                    onClick={() => {
                      handleToggle(user);
                    }}
                  >
                    {user.isActive ? "Deactivate" : "Activate"}
                  </button>
                  <button
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "red",
                      color: "white",
                    }}
                    onClick={() => {
                      handleDelete(user._id);
                    }}
                  >
                    Delete
                  </button>
                  <button
                    style={{
                      marginLeft: "10px",
                      backgroundColor: "orange",
                      color: "white",
                    }}
                    onClick={()=>{handleEdit(user)}}
                  >
                    Edit
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No users found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="add-user-container">
        <button
          className="add-user-btn"
          onClick={() => {
            navigate("/user/signup", { state: { fromAdmin: true } });
          }}
        >
          Add User
        </button>
      </div>
    </div>
    <div>
      {
        modal && (
          <div className="popup-overlay">
            <div className="popup-box">
              <div className="popup-header">
                <span>Edit User</span>
                <button onClick={() => setmodal(false)}>✕</button>
              </div>

              <div className="popup-body">
                <div className="form-group">
                  <label>Username</label>
                  <input
                    type="text"
                    name="username"
                    placeholder="Enter username"
                    value={editUser.username}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={editUser.email}
                    disabled
                    onChange={handleEditChange}
                  />
                </div>

                <div className="form-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    value={editUser.password}
                    disabled
                    onChange={handleEditChange}
                  />
                </div>
              </div>

              <div className="popup-footer">
                <button
                  onClick={() => {
                    setmodal(false);
                  }}
                >
                  Cancel
                </button>
                <button
                  onClick={()=>{handleEditSave()}}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )
      }
    </div>
    </>
  );
};

export default AdminDashboard;
