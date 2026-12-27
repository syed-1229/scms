import jwt from "jsonwebtoken";
import jwtConfig from "../config/jwt.js";

/*
|--------------------------------------------------------------------------
| Optional Auth
|--------------------------------------------------------------------------
| Like `auth`, but lets anonymous visitors through with req.user = null.
| Used by endpoints that serve both the public site and logged-in users.
*/

const optionalAuth = (req, res, next) => {
  let token = null;

  if (req.headers.authorization?.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token && req.cookies?.token) {
    token = req.cookies.token;
  }

  req.user = null;

  if (token) {
    try {
      req.user = jwt.verify(token, jwtConfig.secret);
    } catch {
      req.user = null;
    }
  }

  next();
};

export default optionalAuth;
