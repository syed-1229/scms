import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.js";
import ApiError from "../utils/ApiError.js";

const auth = (req, res, next) => {
  try {
    let token = null;

    // Authorization: Bearer <token>
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // Cookie fallback
    if (!token && req.cookies?.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return next(new ApiError(401, "Access denied. Token not provided."));
    }

    const decoded = jwt.verify(token, jwtConfig.secret);

    req.user = decoded;

    next();
  } catch (error) {
    next(new ApiError(401, "Invalid or expired token."));
  }
};

export default auth;