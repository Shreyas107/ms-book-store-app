const jwt = require("jsonwebtoken");

const { errorResponse } = require("../utils/apiResponse");
const { SECRET_KEY } = require("../config");

const decodeToken = (token) => {
  return jwt.verify(token, SECRET_KEY);
};

exports.verifyAdmin = (request, response, next) => {
  try {
    const authHeader = request?.headers?.authorization;
    // console.log("authHeader: ", authHeader);

    if (!authHeader) throw `Missing Token!`;

    const token = authHeader.split(" ")[1];
    // console.log("token: ", token);

    const decodedToken = decodeToken(token);
    // console.log("decodedToken: ", decodedToken);

    // if role is admin then access the routes else access denied
    if (decodedToken.role === "admin") next();
    else
      response.send(
        errorResponse(`UnAuthorized: You are not allowed to access this route!`)
      );
  } catch (error) {
    console.log("error: bookService: ", error);
    return response.send(errorResponse("Invalid or Expired Token!"));
  }
};
