import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import UserModel from "../Models/UserSchema.js";

export const signupUser = async (req, res) => {
  try {
    const { username, email, password, isActive } = req.body;
    const checkEmail = await UserModel.findOne({ email });
    if (checkEmail) {
      return res.json({
        message: "User is already there!! You can login !!",
        status: false,
      });
    }
    const newUser = new UserModel({ username, email, password, isActive });
    newUser.password = await bcrypt.hash(password, 10);
    await newUser.save();
    return res.json({
      message: "User successfully registered!!",
      status: true,
      newUser: newUser,
    });
  } catch (error) {
    return res.json({ message: error.message, status: false });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password, isActive } = req.body;
    const checkEmail = await UserModel.findOne({ email });
    if (!checkEmail) {
      return res.json({
        message: "Email entered is not correct!!",
        status: false,
      });
    }
    const checkPassword = await bcrypt.compare(password, checkEmail.password);
    if (!checkPassword) {
      return res.json({
        message: "Password entered is not correct !!",
        status: false,
      });
    }
    if(checkEmail.isActive===false){
      return res.json({message:"You are not Authorized to login !!"})
    }
    const jwtToken = jwt.sign(
      { id: checkEmail._id, email: checkEmail.email },
      process.env.SECRET_KEY,
      { expiresIn: "2h" }
    );
    return res.json({
      message: "User Successfully logged In!!",
      status: true,
      jwtToken: jwtToken,
      name: checkEmail.username,
      isActive:checkEmail.isActive
    });
  } catch (error) {
    return res.json({ message: error.message, status: false });
  }
};

export const getLoggedInUser=async(req,res)=>{
  try {
    console.log(req.userId);
    const id=req.userId;
    const user=await UserModel.findById(id);
    return res.json({message:"User Found!!",status:true,user:user})
  } catch (error) {
    return res.json({message:error.message});
  }
}

export const deleteUser=async(req,res)=>{
  try {
    const id=req.params.id;
    await UserModel.findByIdAndDelete(id);
    return res.json({message:'User Deleted!!',status:true})
  } catch (error) {
    return res.json({message:error.message,status:false})
  }
}



export const updateUser=async(req,res)=>{
  try {
    const id=req.params.id;
    const updatedUser=await UserModel.findByIdAndUpdate(id,req.body,{new:true});
    return res.json({message:"User Updated!!",status:true,updatedUser:updatedUser})
  } catch (error) {
    return res.json({message:error.message,status:false})
  }
}
