import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.js";

const generateToken = (payload) => {
  return jwt.sign(payload, jwtConfig.secret, {
    expiresIn: jwtConfig.expiresIn,
  });
};

export default generateToken;