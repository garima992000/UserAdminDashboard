import adminInstance from "../AdminInstance.js";
import axiosInstance from "../axiosInstance.js";

export const signupUser = async (data) => {
  try {
    let response = await axiosInstance.post("/signupUser", data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const loginUser = async (data) => {
  try {
    let response = await axiosInstance.post("/loginUser", data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
};

export const getAllUsers=async()=>{
    try {
        let response=await adminInstance.get('/allusers');
        return response.data;
    } catch (error) {
        console.log(error);
    }
}

export const getLoggedInUser=async()=>{
  try {
    let response=await axiosInstance.get('/getLoggedInUser');
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

export const deleteUser=async(id)=>{
  try {
    let response=await axiosInstance.delete(`/deleteUser/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

export const updateUser=async(id,data)=>{
  try {
    let response=await axiosInstance.patch(`/editUser/${id}`,data);
    return response.data;
  } catch (error) {
    console.log(error);
  }
}

