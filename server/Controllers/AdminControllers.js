import AdminModel from "../Models/AdminSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import UserModel from "../Models/UserSchema.js";
export const signup = async (req, res) => {
  try {
    const { email, password } = req.body;
    const checkUser = await AdminModel.findOne({ email });
    if (checkUser) {
      return res.json({
        message: "User already there !! You can login !!",
        status: false,
      });
    }
    const newUser = new AdminModel({ email, password });
    newUser.password = await bcrypt.hash(password, 10);
    await newUser.save();
    return res.json({
      message: "Successfully signed up!!",
      status: true,
      newUser,
    });
  } catch (error) {
    return res.json({ message: error, status: false });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const checkEmail = await AdminModel.findOne({ email });
    if (!checkEmail) {
      return res.json({
        message: "Email entered is not correct!!",
        status: false,
      });
    }
    const checkPassword = await bcrypt.compare(password, checkEmail.password);
    if (!checkPassword) {
      return res.json({
        message: "Password entered is not correct!!",
        status: false,
      });
    }
    const jwtToken = jwt.sign(
      { id: checkEmail._id, email: checkEmail.email },
      process.env.SECRET_KEY,
      { expiresIn: "2h" }
    );
    return res.json({
      message: "Successfully logged In !!",
      jwtToken,
      name: checkEmail.username,
      status: true,
    });
  } catch (error) {
    return res.json({ message: error.message, status: false });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const allUsers = await UserModel.find();
    if (allUsers.length === 0) {
      return res.json({ message: "No User Found !!", status: false });
    }
    return res.json({
      message: "List of all Users found !!",
      status: true,
      allUsers: allUsers,
    });
  } catch (error) {
    return res.json({ message: error.message, status: false });
  }
};

export const updateStatus = async (req, res) => {
  const { active } = req.body;
  try {
    const id = req.params.id;
    const updateUser = await UserModel.findByIdAndUpdate(
      id,
      {
        isActive: active,
      },
      { new: true }
    );

    return res.json({
      message: "Status Updated!!",
      status: true,
      updatedUser: updateUser,
    });
  } catch (error) {
    return res.json({ message: error.message, status: false });
  }
};
