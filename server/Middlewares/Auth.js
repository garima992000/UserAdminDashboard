import jwt from "jsonwebtoken";

const Auth = async (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    return res.json({ message: "Token not provided!!", status: false });
  }
  try {
    const Auth = token.split(" ")[1];

    const decoded = jwt.verify(Auth, process.env.SECRET_KEY);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.json({ message: error.message, status: false });
  }
};

export default Auth;
