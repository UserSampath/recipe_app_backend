import jwt from 'jsonwebtoken';
import { User } from "../models/model.js";


export const userAuthentication = async (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization) {
    return res.status(401).json({ error: "Authorization token required" });
  }
  const token = authorization.split(" ")[1];
  try {
    const { userId } = jwt.verify(token, process.env.SECRET);
    req.user = await User.findByPk(userId);
    next();
  } catch (error) {
    res.status(401).json({ error: "Request is not authorized" });
  }
};



export const userAuthenticationHome = async (req, res, next) => {
  const { authorization } = req.headers;
  if (!authorization) {
    return res.status(401).json({ response_code: 401, success: false, error: "Authorization token required" });
  }
  const token = authorization.split(" ")[1];
  try {
    const { userId } = jwt.verify(token, process.env.SECRET);
    const userData = await User.findByPk(userId);
    console.log(userId)
    if (userData) {
      res.status(200).json({
        response_code: 200,
        success: true,
        message: "user authenticated",
        user: userData,
      });
    } else {
      res.status(401).json({ response_code: 401, success: false, error: "Request is not authorized" });
    }
  } catch (error) {
    console.log(error)
    res.status(401).json({ response_code: 401, success: false, error: "Request is not authorized" });
  }
};



export const findUserFromToken = async (token) => {
  try {
    const { userId } = jwt.verify(token, process.env.SECRET);
    const userData = await User.findByPk(userId);
    console.log(userId)
    if (userData) {
      return ({
        success: true,
        user: userData,
      });
    } else {
      return ({ success: false });
    }
  } catch (error) {
    console.log(error)
    return ({ success: false });
  }
};