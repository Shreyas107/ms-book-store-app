const { errorResponse } = require("../utils/apiResponse");
const { verifyToken } = require("../utils/token");

exports.checkAuthentication = (request, response, next) => {
  // skipping urls
  if (request.url === "/user/register" || request.url === "/user/login")
    return next();

  try {
    // check for token in headers
    const authHeader = request.headers.authorization;
    // console.log("authHeader: ", authHeader);

    // if headers is missing
    if (!authHeader) return response.send(errorResponse("Missing Token"));

    // splitting bearer and token using split()
    const token = authHeader.split(" ")[1];

    // decoding the token
    const decodedToken = verifyToken(token);
    // console.log("decodedToken: ", decodedToken);

    // attaching user object into request object
    request.user = decodedToken;

    return next();
  } catch (error) {
    return response.send(errorResponse("Invalid Token!"));
  }
};
