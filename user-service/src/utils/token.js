const jwt = require("jsonwebtoken");
const { SECRET_KET } = require("../config/config");

exports.createToken = (user) => {
  const userInfo = {
    userId: user.id,
    firstName: user.first_name,
    lastName: user.last_name,
    email: user.email,
    role: user.role,
  };

  return jwt.sign(userInfo, SECRET_KET);
};

exports.verifyToken = (token) => {
  return jwt.verify(token, SECRET_KET);
};

exports.extractTokenFromHeader = (request) => {
  const authHeader = request.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return null;

  return authHeader.split(" ")[1];
};
